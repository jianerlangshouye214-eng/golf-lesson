document.addEventListener('DOMContentLoaded', () => {
    const sessionGrid = document.getElementById('sessionGrid');
    const sessionCountEl = document.getElementById('sessionCount');
    const modal = document.getElementById('mediaModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const mediaPlayer = document.getElementById('mediaPlayer');
    
    const imageModal = document.getElementById('imageModal');
    const enlargedImage = document.getElementById('enlargedImage');
    
    const closeButtons = document.querySelectorAll('.close-button');

    // Render music list
    function renderMusic() {
        const grids = document.querySelectorAll('.session-grid');
        if (grids.length === 0) return;
        
        grids.forEach(grid => {
            const menuId = grid.getAttribute('data-menu');
            grid.innerHTML = '';
            
            const filteredData = musicData.filter(item => item.menu === menuId);
            
            filteredData.forEach(item => {
                const card = document.createElement('div');
                card.className = 'session-card';
                
                const paddedNum = item.num.toString().padStart(2, '0');
                const imageUrl = item.cover || `images/${paddedNum}.png`;
                
                // Extract file ID if full URL
                let fileId = '';
                const match = item.link.match(/[-\w]{25,}/);
                if (match) {
                    fileId = match[0];
                }
                
                const embedUrl = fileId ? `https://drive.google.com/file/d/${fileId}/preview` : '';
                
                card.innerHTML = `
                    <div class="session-num">${paddedNum}</div>
                    <div class="session-thumbnail">
                        <img src="${imageUrl}" alt="${item.title}" onerror="this.src='https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=200';">
                    </div>
                    <div class="session-info">
                        <div class="session-title">${item.artist ? item.artist + ' - ' : ''}${item.title}</div>
                        <div class="session-desc">${item.description || ''}</div>
                        <div class="audio-player-container">
                            <iframe class="audio-player-iframe" src="${embedUrl}" frameborder="0" allow="autoplay"></iframe>
                        </div>
                    </div>
                `;
                
                // Create thumbnail click handler
                const thumb = card.querySelector('.session-thumbnail img');
                if (thumb) {
                    thumb.style.cursor = 'zoom-in';
                    thumb.onclick = (e) => {
                        e.stopPropagation();
                        openImageModal(imageUrl);
                    };
                }
                
                grid.appendChild(card);
            });
        });
    }

    function openImageModal(src) {
        if (!imageModal || !enlargedImage) return;
        enlargedImage.src = src;
        imageModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    // Modal logic
    function openModal(item) {
        // (This function used to be for the modal-based audio player, now using inline)
        // Keep it for potential video support or future use.
    }

    function closeModal() {
        modal.style.display = 'none';
        if (imageModal) imageModal.style.display = 'none';
        mediaPlayer.src = 'about:blank'; 
        document.body.style.overflow = 'auto';
    }

    closeButtons.forEach(btn => btn.onclick = closeModal);
    
    window.onclick = (event) => {
        if (event.target == modal || event.target == imageModal) {
            closeModal();
        }
    };

    renderMusic();
});
