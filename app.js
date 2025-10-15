// Initialize Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Global variables
let map;
let markerClusterGroup; // Marker cluster group
let currentProject = null;
let currentLocation = null;
let currentWeather = null;
let currentAddress = '';
let videoStream = null;
let photoMarkers = [];
let currentPhotoData = null; // Store current photo data for download

// DOM Elements
const mapView = document.getElementById('mapView');
const cameraView = document.getElementById('cameraView');
const videoElement = document.getElementById('videoElement');
const canvas = document.getElementById('canvas');
const cameraBtn = document.getElementById('cameraBtn');
const backBtn = document.getElementById('backBtn');
const captureBtn = document.getElementById('captureBtn');
const loadingIndicator = document.getElementById('loadingIndicator');

// Modal elements
const projectModal = document.getElementById('projectModal');
const createProjectModal = document.getElementById('createProjectModal');
const photoModal = document.getElementById('photoModal');
const photoListModal = document.getElementById('photoListModal');

// Initialize app
document.addEventListener('DOMContentLoaded', async () => {
    await initMap();
    await getUserLocation();
    setupEventListeners();
    showProjectSelectionModal();
});

// Initialize Map
async function initMap() {
    map = L.map('map').setView(MAP_CONFIG.defaultCenter, MAP_CONFIG.defaultZoom);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: MAP_CONFIG.maxZoom
    }).addTo(map);

    // Initialize marker cluster group
    markerClusterGroup = L.markerClusterGroup({
        maxClusterRadius: 80,
        spiderfyOnMaxZoom: false,
        showCoverageOnHover: false,
        zoomToBoundsOnClick: false,
        iconCreateFunction: function(cluster) {
            const count = cluster.getChildCount();
            let size = 'small';

            if (count > 10) {
                size = 'large';
            } else if (count > 5) {
                size = 'medium';
            }

            return L.divIcon({
                html: '<div>' + count + '</div>',
                className: 'marker-cluster marker-cluster-' + size,
                iconSize: L.point(40, 40)
            });
        }
    });

    // Handle cluster click to show photo list
    markerClusterGroup.on('clusterclick', function(e) {
        const cluster = e.layer;
        const childMarkers = cluster.getAllChildMarkers();
        const photos = childMarkers.map(marker => marker.options.photoData);
        showPhotoListModal(photos);
    });

    map.addLayer(markerClusterGroup);

    // Add user location marker
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            const userLat = position.coords.latitude;
            const userLng = position.coords.longitude;
            map.setView([userLat, userLng], MAP_CONFIG.defaultZoom);

            L.marker([userLat, userLng]).addTo(map)
                .bindPopup('Lokasi Anda')
                .openPopup();
        });
    }
}

// Get user location
async function getUserLocation() {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject('Geolocation tidak didukung');
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                currentLocation = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                };

                // Get address from coordinates
                await getAddressFromCoords(currentLocation.latitude, currentLocation.longitude);

                // Get weather data
                await getWeatherData(currentLocation.latitude, currentLocation.longitude);

                resolve(currentLocation);
            },
            (error) => {
                console.error('Error getting location:', error);
                reject(error);
            },
            {
                enableHighAccuracy: true
            }
        );
    });
}

// Get address from coordinates using OpenStreetMap Nominatim
async function getAddressFromCoords(lat, lng) {
    try {
        const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
        );
        const data = await response.json();
        currentAddress = data.display_name || 'Alamat tidak ditemukan';
    } catch (error) {
        console.error('Error getting address:', error);
        currentAddress = 'Alamat tidak tersedia';
    }
}

// Get weather data from OpenWeatherMap
async function getWeatherData(lat, lng) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${WEATHER_API_KEY}&units=metric`
        );
        const data = await response.json();
        currentWeather = {
            temp: Math.round(data.main.temp),
            description: data.weather[0].description,
            icon: data.weather[0].icon
        };
    } catch (error) {
        console.error('Error getting weather:', error);
        currentWeather = {
            temp: '--',
            description: 'Data cuaca tidak tersedia'
        };
    }
}

// Setup event listeners
function setupEventListeners() {
    // Camera button
    cameraBtn.addEventListener('click', openCamera);

    // Back button
    backBtn.addEventListener('click', closeCamera);

    // Capture button
    captureBtn.addEventListener('click', capturePhoto);

    // Project selection
    document.getElementById('changeProjectBtn').addEventListener('click', showProjectSelectionModal);
    document.getElementById('createProjectBtn').addEventListener('click', showCreateProjectModal);
    document.getElementById('cancelProjectBtn').addEventListener('click', hideCreateProjectModal);
    document.getElementById('saveProjectBtn').addEventListener('click', createProject);

    // Close photo modal
    document.querySelector('.close-modal').addEventListener('click', () => {
        photoModal.classList.remove('show');
    });

    // Download photo button
    document.getElementById('downloadPhotoBtn').addEventListener('click', downloadPhoto);

    // Close photo list modal
    document.getElementById('closePhotoList').addEventListener('click', () => {
        photoListModal.classList.remove('show');
    });

    // Update time mark overlay every second
    setInterval(updateTimeMarkOverlay, 1000);
}

// Show project selection modal
async function showProjectSelectionModal() {
    const projectList = document.getElementById('projectList');
    projectList.innerHTML = '<p style="text-align: center; color: #666;">Memuat proyek...</p>';

    projectModal.classList.add('show');

    // Load projects from Supabase
    const { data: projects, error } = await supabase
        .from('projects')
        .select(`
            *,
            photos:photos(count)
        `)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error loading projects:', error);
        projectList.innerHTML = '<p style="text-align: center; color: red;">Gagal memuat proyek</p>';
        return;
    }

    if (!projects || projects.length === 0) {
        projectList.innerHTML = '<p style="text-align: center; color: #666;">Belum ada proyek. Buat proyek baru untuk memulai.</p>';
        return;
    }

    projectList.innerHTML = '';
    projects.forEach(project => {
        const projectItem = document.createElement('div');
        projectItem.className = 'project-item';
        projectItem.innerHTML = `
            <h3>${project.name}</h3>
            ${project.description ? `<p>${project.description}</p>` : ''}
            <p class="photo-count"><i class="fas fa-camera"></i> ${project.photos[0]?.count || 0} foto</p>
        `;
        projectItem.addEventListener('click', () => selectProject(project));
        projectList.appendChild(projectItem);
    });
}

// Show create project modal
function showCreateProjectModal() {
    createProjectModal.classList.add('show');
    document.getElementById('projectName').value = '';
    document.getElementById('projectDescription').value = '';
}

// Hide create project modal
function hideCreateProjectModal() {
    createProjectModal.classList.remove('show');
}

// Create new project
async function createProject() {
    const name = document.getElementById('projectName').value.trim();
    const description = document.getElementById('projectDescription').value.trim();

    if (!name) {
        alert('Nama proyek harus diisi!');
        return;
    }

    const { data, error } = await supabase
        .from('projects')
        .insert([
            { name, description }
        ])
        .select()
        .single();

    if (error) {
        console.error('Error creating project:', error);
        alert('Gagal membuat proyek');
        return;
    }

    hideCreateProjectModal();
    selectProject(data);
    showProjectSelectionModal();
}

// Select project
async function selectProject(project) {
    currentProject = project;
    document.getElementById('currentProjectName').textContent = project.name;
    cameraBtn.disabled = false;
    cameraBtn.title = 'Buka Kamera';
    projectModal.classList.remove('show');

    // Load photos for this project
    await loadProjectPhotos(project.id);
}

// Load project photos
async function loadProjectPhotos(projectId) {
    // Clear existing markers
    markerClusterGroup.clearLayers();
    photoMarkers = [];

    const { data: photos, error } = await supabase
        .from('photos')
        .select('*')
        .eq('project_id', projectId);

    if (error) {
        console.error('Error loading photos:', error);
        return;
    }

    if (!photos || photos.length === 0) {
        return;
    }

    // Add markers for each photo
    photos.forEach(photo => {
        addPhotoMarker(photo);
    });
}

// Add photo marker to map
function addPhotoMarker(photo) {
    const photoIcon = L.divIcon({
        className: 'custom-photo-marker',
        html: `<img src="${photo.thumbnail_url || photo.photo_url}" class="photo-marker" />`,
        iconSize: [60, 45], // Rectangular size
        iconAnchor: [30, 22]
    });

    const marker = L.marker([photo.latitude, photo.longitude], {
        icon: photoIcon,
        photoData: photo // Store photo data in marker options
    });

    marker.on('click', () => showPhotoPreview(photo));

    // Add to cluster group
    markerClusterGroup.addLayer(marker);
    photoMarkers.push(marker);
}

// Show photo preview
function showPhotoPreview(photo) {
    currentPhotoData = photo; // Store for download
    document.getElementById('photoPreview').src = photo.photo_url;
    document.getElementById('photoTime').textContent = new Date(photo.created_at).toLocaleString('id-ID');
    document.getElementById('photoLocation').textContent = photo.address;
    document.getElementById('photoCoords').textContent = `${photo.latitude.toFixed(6)}, ${photo.longitude.toFixed(6)}`;

    photoModal.classList.add('show');
}

// Open camera
async function openCamera() {
    if (!currentProject) {
        alert('Pilih proyek terlebih dahulu!');
        return;
    }

    // Get fresh location and weather data
    await getUserLocation();

    // Request camera access
    try {
        videoStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' },
            audio: false
        });

        videoElement.srcObject = videoStream;

        // Switch to camera view
        mapView.classList.remove('active');
        cameraView.classList.add('active');

        // Start updating time mark
        updateTimeMarkOverlay();
    } catch (error) {
        console.error('Error accessing camera:', error);
        alert('Gagal mengakses kamera. Pastikan Anda memberikan izin kamera.');
    }
}

// Close camera
function closeCamera() {
    if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
        videoStream = null;
    }

    // Switch back to map view
    cameraView.classList.remove('active');
    mapView.classList.add('active');
}

// Update time mark overlay
function updateTimeMarkOverlay() {
    const now = new Date();

    // Time
    const timeStr = now.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    document.getElementById('timeDisplay').textContent = timeStr;

    // Date
    const dateStr = now.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
    document.getElementById('dateDisplay').textContent = dateStr;

    // Location
    if (currentAddress) {
        const shortAddress = currentAddress.length > 50
            ? currentAddress.substring(0, 50) + '...'
            : currentAddress;
        document.getElementById('locationDisplay').textContent = shortAddress;
    }

    // Weather
    if (currentWeather) {
        document.getElementById('weatherDisplay').textContent =
            `${currentWeather.temp}°C, ${currentWeather.description}`;
    }

    // Coordinates
    if (currentLocation) {
        document.getElementById('coordsDisplay').textContent =
            `${currentLocation.latitude.toFixed(6)}, ${currentLocation.longitude.toFixed(6)}`;
    }
}

// Capture photo
async function capturePhoto() {
    if (!currentProject || !currentLocation) {
        alert('Data tidak lengkap. Pastikan lokasi terdeteksi.');
        return;
    }

    // Show loading
    loadingIndicator.classList.add('show');

    try {
        // Set canvas size to match video
        canvas.width = videoElement.videoWidth;
        canvas.height = videoElement.videoHeight;

        const ctx = canvas.getContext('2d');

        // Draw video frame
        ctx.drawImage(videoElement, 0, 0);

        // Add time mark overlay to photo
        drawTimeMarkOnCanvas(ctx);

        // Convert canvas to blob
        const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.9));

        // Generate unique filename
        const filename = `${currentProject.id}_${Date.now()}.jpg`;

        // Upload to Supabase Storage
        const { data: uploadData, error: uploadError } = await supabase.storage
            .from('photos')
            .upload(filename, blob, {
                contentType: 'image/jpeg',
                cacheControl: '3600'
            });

        if (uploadError) {
            throw uploadError;
        }

        // Get public URL
        const { data: urlData } = supabase.storage
            .from('photos')
            .getPublicUrl(filename);

        const photoUrl = urlData.publicUrl;

        // Create thumbnail (smaller version)
        const thumbnailBlob = await createThumbnail(blob);
        const thumbnailFilename = `thumb_${filename}`;

        const { data: thumbUploadData } = await supabase.storage
            .from('photos')
            .upload(thumbnailFilename, thumbnailBlob, {
                contentType: 'image/jpeg',
                cacheControl: '3600'
            });

        const { data: thumbUrlData } = supabase.storage
            .from('photos')
            .getPublicUrl(thumbnailFilename);

        // Save photo metadata to database
        const { data: photoData, error: dbError } = await supabase
            .from('photos')
            .insert([
                {
                    project_id: currentProject.id,
                    photo_url: photoUrl,
                    thumbnail_url: thumbUrlData.publicUrl,
                    latitude: currentLocation.latitude,
                    longitude: currentLocation.longitude,
                    address: currentAddress,
                    weather: currentWeather ? `${currentWeather.temp}°C, ${currentWeather.description}` : null
                }
            ])
            .select()
            .single();

        if (dbError) {
            throw dbError;
        }

        // Add marker to map
        addPhotoMarker(photoData);

        // Close camera and return to map
        closeCamera();

        // Center map on new photo
        map.setView([currentLocation.latitude, currentLocation.longitude], MAP_CONFIG.defaultZoom);

        alert('Foto berhasil disimpan!');

    } catch (error) {
        console.error('Error capturing photo:', error);
        alert('Gagal menyimpan foto: ' + error.message);
    } finally {
        loadingIndicator.classList.remove('show');
    }
}

// Draw time mark on canvas
function drawTimeMarkOnCanvas(ctx) {
    const now = new Date();

    // Semi-transparent background
    const overlayHeight = 180;
    const margin = 20;
    const boxWidth = ctx.canvas.width - (margin * 2);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(margin, ctx.canvas.height - overlayHeight - margin, boxWidth, overlayHeight);

    // Text settings
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px Courier New';

    let yPos = ctx.canvas.height - overlayHeight - margin + 30;
    const lineHeight = 30;

    // Time
    const timeStr = now.toLocaleTimeString('id-ID');
    ctx.fillText(`⏰ ${timeStr}`, margin + 15, yPos);
    yPos += lineHeight;

    // Date
    const dateStr = now.toLocaleDateString('id-ID');
    ctx.fillText(`📅 ${dateStr}`, margin + 15, yPos);
    yPos += lineHeight;

    // Location (truncated)
    const shortAddress = currentAddress.length > 40
        ? currentAddress.substring(0, 40) + '...'
        : currentAddress;
    ctx.fillText(`📍 ${shortAddress}`, margin + 15, yPos);
    yPos += lineHeight;

    // Weather
    if (currentWeather) {
        ctx.fillText(`☁️ ${currentWeather.temp}°C, ${currentWeather.description}`, margin + 15, yPos);
        yPos += lineHeight;
    }

    // Coordinates
    ctx.fillText(
        `🧭 ${currentLocation.latitude.toFixed(6)}, ${currentLocation.longitude.toFixed(6)}`,
        margin + 15,
        yPos
    );
}

// Create thumbnail from blob
async function createThumbnail(blob) {
    return new Promise((resolve) => {
        const img = new Image();
        const url = URL.createObjectURL(blob);

        img.onload = () => {
            const thumbCanvas = document.createElement('canvas');
            const maxSize = 150;
            let width = img.width;
            let height = img.height;

            if (width > height) {
                if (width > maxSize) {
                    height *= maxSize / width;
                    width = maxSize;
                }
            } else {
                if (height > maxSize) {
                    width *= maxSize / height;
                    height = maxSize;
                }
            }

            thumbCanvas.width = width;
            thumbCanvas.height = height;

            const thumbCtx = thumbCanvas.getContext('2d');
            thumbCtx.drawImage(img, 0, 0, width, height);

            thumbCanvas.toBlob((thumbBlob) => {
                URL.revokeObjectURL(url);
                resolve(thumbBlob);
            }, 'image/jpeg', 0.8);
        };

        img.src = url;
    });
}

// Download photo
async function downloadPhoto() {
    if (!currentPhotoData) {
        alert('Tidak ada foto untuk didownload');
        return;
    }

    try {
        // Fetch the photo
        const response = await fetch(currentPhotoData.photo_url);
        const blob = await response.blob();

        // Create download link
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;

        // Generate filename from project and timestamp
        const timestamp = new Date(currentPhotoData.created_at).getTime();
        a.download = `${currentProject.name}_${timestamp}.jpg`;

        document.body.appendChild(a);
        a.click();

        // Cleanup
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

    } catch (error) {
        console.error('Error downloading photo:', error);
        alert('Gagal mendownload foto');
    }
}

// Show photo list modal (when cluster is clicked)
function showPhotoListModal(photos) {
    if (!photos || photos.length === 0) {
        return;
    }

    // Update photo count
    document.getElementById('photoListCount').textContent = photos.length;

    // Create photo grid
    const photoGrid = document.getElementById('photoGrid');
    photoGrid.innerHTML = '';

    photos.forEach(photo => {
        const gridItem = document.createElement('div');
        gridItem.className = 'photo-grid-item';

        const photoDate = new Date(photo.created_at).toLocaleDateString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });

        gridItem.innerHTML = `
            <img src="${photo.thumbnail_url || photo.photo_url}" alt="Photo" />
            <div class="photo-date">${photoDate}</div>
        `;

        gridItem.addEventListener('click', () => {
            photoListModal.classList.remove('show');
            showPhotoPreview(photo);
        });

        photoGrid.appendChild(gridItem);
    });

    // Show modal
    photoListModal.classList.add('show');
}

