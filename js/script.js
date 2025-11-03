        // Countdown Timer
        function updateCountdown() {
            const days = document.querySelector('.time-unit:nth-child(1) strong');
            const hours = document.querySelector('.time-unit:nth-child(2) strong');
            const mins = document.querySelector('.time-unit:nth-child(3) strong');
            const secs = document.querySelector('.time-unit:nth-child(4) strong');

            let d = 47, h = 6, m = 52, s = 13;

            setInterval(() => {
                s--;
                if (s < 0) {
                    s = 59;
                    m--;
                }
                if (m < 0) {
                    m = 59;
                    h--;
                }
                if (h < 0) {
                    h = 23;
                    d--;
                }

                days.textContent = d.toString().padStart(2, '0');
                hours.textContent = h.toString().padStart(2, '0');
                mins.textContent = m.toString().padStart(2, '0');
                secs.textContent = s.toString().padStart(2, '0');
            }, 1000);
        }

        updateCountdown();

        // Search functionality
        document.querySelector('.search-btn').addEventListener('click', () => {
            const query = document.querySelector('.search-input').value;
            if (query) {
                console.log('Searching for:', query);
            }
        });

        document.querySelector('.search-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                document.querySelector('.search-btn').click();
            }
        });

// Price Range Slider Functionality
document.addEventListener('DOMContentLoaded', function() {
    const minSlider = document.getElementById('volt-lower');
    const maxSlider = document.getElementById('volt-upper');
    const minInput = document.getElementById('quantum-min');
    const maxInput = document.getElementById('quantum-max');
    const priceText = document.getElementById('crystal-text');
    const sliderRange = document.querySelector('.nimbus-span');
    
    // Update slider visual range
    function updateSliderRange() {
        const minPercent = (minSlider.value / minSlider.max) * 100;
        const maxPercent = (maxSlider.value / maxSlider.max) * 100;
        
        sliderRange.style.left = minPercent + '%';
        sliderRange.style.width = (maxPercent - minPercent) + '%';
    }
    
    // Update price display text
    function updatePriceDisplay() {
        priceText.textContent = `$${minInput.value} — $${maxInput.value}`;
    }
    
    // Handle slider min change
    minSlider.addEventListener('input', function() {
        let minVal = parseInt(this.value);
        let maxVal = parseInt(maxSlider.value);
        
        if (minVal >= maxVal) {
            this.value = maxVal - 1;
            minVal = maxVal - 1;
        }
        
        minInput.value = minVal;
        updateSliderRange();
        updatePriceDisplay();
    });
    
    // Handle slider max change
    maxSlider.addEventListener('input', function() {
        let maxVal = parseInt(this.value);
        let minVal = parseInt(minSlider.value);
        
        if (maxVal <= minVal) {
            this.value = minVal + 1;
            maxVal = minVal + 1;
        }
        
        maxInput.value = maxVal;
        updateSliderRange();
        updatePriceDisplay();
    });
    
    // Handle min input change
    minInput.addEventListener('change', function() {
        let minVal = parseInt(this.value) || 0;
        let maxVal = parseInt(maxInput.value);
        
        if (minVal < 0) minVal = 0;
        if (minVal >= maxVal) minVal = maxVal - 1;
        
        this.value = minVal;
        minSlider.value = minVal;
        updateSliderRange();
        updatePriceDisplay();
    });
    
    // Handle max input change
    maxInput.addEventListener('change', function() {
        let maxVal = parseInt(this.value) || 0;
        let minVal = parseInt(minInput.value);
        
        if (maxVal <= minVal) maxVal = minVal + 1;
        if (maxVal > 100) maxVal = 100;
        
        this.value = maxVal;
        maxSlider.value = maxVal;
        updateSliderRange();
        updatePriceDisplay();
    });
    
    // Initialize slider range
    updateSliderRange();
    updatePriceDisplay();
    
    // Category checkbox functionality
    const checkboxInputs = document.querySelectorAll('.silent-toggle');
    
    checkboxInputs.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const customCheckbox = this.nextElementSibling;
            
            if (this.checked) {
                customCheckbox.classList.add('checked');
            } else {
                customCheckbox.classList.remove('checked');
            }
        });
    });
    
    // Expand button functionality
    const expandButtons = document.querySelectorAll('.toggle-icon');
    
    expandButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Toggle between + and -
            if (this.textContent === '+') {
                this.textContent = '−';
            } else {
                this.textContent = '+';
            }
            
            // Here you can add functionality to show/hide subcategories
            console.log('Expand/Collapse category');
        });
    });
    
    // Filter button functionality
    const filterButton = document.querySelector('.phoenix-trigger');
    
    filterButton.addEventListener('click', function() {
        const minPrice = minInput.value;
        const maxPrice = maxInput.value;
        const selectedCategories = [];
        
        checkboxInputs.forEach(checkbox => {
            if (checkbox.checked) {
                const categoryName = checkbox.parentElement.querySelector('.meteor-name').textContent;
                selectedCategories.push(categoryName);
            }
        });
        
        console.log('Filtering products...');
        console.log('Price range:', minPrice, '-', maxPrice);
        console.log('Selected categories:', selectedCategories);
        
        // Here you would typically trigger your filtering logic
        // For example, make an AJAX call or filter displayed products
    });
});

// ================================
// WISHLIST FUNCTIONALITY
// ================================
const wishlistButtons = document.querySelectorAll('.wishlist-btn');

wishlistButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.stopPropagation();
    button.classList.toggle('active');
  });
});






// ========================================
// ADD TO CART FUNCTIONALITY
// ========================================
const stockButtons = document.querySelectorAll('.stock-btn');

stockButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const productCard = button.closest('.product-card');
        const productTitle = productCard.querySelector('.product-title').textContent;
        
        // Animation effect
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
        
        showNotification(`${productTitle} added to cart!`);
        
        // You can add actual cart logic here
        console.log('Added to cart:', productTitle);
    });
});

// ========================================
// PRODUCT CARD CLICK
// ========================================
const productCards = document.querySelectorAll('.product-card');

productCards.forEach(card => {
    card.addEventListener('click', (e) => {
        if (e.target.closest('.wishlist-btn') || e.target.closest('.stock-btn')) {
            return;
        }
        
        const productTitle = card.querySelector('.product-title').textContent;
        console.log('View product:', productTitle);
        // Add your navigation logic here
        // window.location.href = `/product/${productId}`;
    });
});

// ========================================
// SORT FUNCTIONALITY
// ========================================
const sortSelect = document.getElementById('sortSelect');

sortSelect.addEventListener('change', (e) => {
    const sortValue = e.target.value;
    const grid = document.querySelector('.products-grid');
    const cards = Array.from(grid.querySelectorAll('.product-card'));
    
    cards.sort((a, b) => {
        switch (sortValue) {
            case 'price-low':
                return getPriceValue(a) - getPriceValue(b);
            case 'price-high':
                return getPriceValue(b) - getPriceValue(a);
            case 'rating':
                return getRatingValue(b) - getRatingValue(a);
            case 'latest':
            default:
                return 0;
        }
    });
    
    // Clear and re-append sorted cards
    grid.innerHTML = '';
    cards.forEach(card => grid.appendChild(card));
    
    showNotification(`Sorted by: ${e.target.options[e.target.selectedIndex].text}`);
});

// Helper function to get price value
function getPriceValue(card) {
    const priceText = card.querySelector('.current-price').textContent;
    const price = parseFloat(priceText.replace('$', '').split('-')[0]);
    return price;
}

// Helper function to get rating value
function getRatingValue(card) {
    const ratingCount = card.querySelectorAll('.product-rating .fas.fa-star').length;
    const halfStar = card.querySelector('.product-rating .fa-star-half-alt') ? 0.5 : 0;
    return ratingCount + halfStar;
}

// ========================================
// ITEMS PER PAGE
// ========================================
const itemsSelect = document.getElementById('itemsSelect');

itemsSelect.addEventListener('change', (e) => {
    const itemsPerPage = e.target.value;
    console.log('Items per page:', itemsPerPage);
    showNotification(`Showing ${itemsPerPage} items per page`);
    // Add pagination logic here
});

// ========================================
// VIEW TOGGLE (GRID/LIST)
// ========================================
const viewButtons = document.querySelectorAll('.view-btn');

viewButtons.forEach(button => {
    button.addEventListener('click', () => {
        viewButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const view = button.dataset.view;
        const grid = document.querySelector('.products-grid');
        
        if (view === 'list') {
            grid.style.gridTemplateColumns = '1fr';
            grid.querySelectorAll('.product-card').forEach(card => {
                card.style.display = 'grid';
                card.style.gridTemplateColumns = '200px 1fr';
                card.style.gap = '20px';
            });
            showNotification('List view activated');
        } else {
            grid.style.gridTemplateColumns = 'repeat(5, 1fr)';
            grid.querySelectorAll('.product-card').forEach(card => {
                card.style.display = 'block';
            });
            showNotification('Grid view activated');
        }
    });
});

// ========================================
// FILTER TAGS
// ========================================
const filterTags = document.querySelectorAll('.filter-tag');

filterTags.forEach(tag => {
    tag.addEventListener('click', () => {
        const filterText = tag.textContent.trim();
        
        if (filterText.includes('Clear filters')) {
            // Remove all filters
            document.querySelectorAll('.filter-tag').forEach(t => {
                if (!t.textContent.includes('Clear filters')) {
                    t.style.display = 'none';
                }
            });
            showNotification('All filters cleared');
        } else {
            // Remove specific filter
            tag.style.display = 'none';
            showNotification(`Filter removed: ${filterText}`);
        }
    });
});

// ========================================
// NOTIFICATION SYSTEM
// ========================================
function showNotification(message) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: #1a1a1a;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
        font-size: 14px;
        font-weight: 500;
    `;
    
    // Add animation keyframes
    if (!document.querySelector('#notificationStyles')) {
        const style = document.createElement('style');
        style.id = 'notificationStyles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========================================
// PRODUCT HOVER EFFECTS
// ========================================
productCards.forEach(card => {
    const image = card.querySelector('.product-image img');
    
    card.addEventListener('mouseenter', () => {
        image.style.transform = 'scale(1.05)';
        image.style.transition = 'transform 0.3s ease';
    });
    
    card.addEventListener('mouseleave', () => {
        image.style.transform = 'scale(1)';
    });
});

// ========================================
// LAZY LOADING IMAGES (Optional)
// ========================================
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            // Load actual image here when you have real image URLs
            img.style.opacity = '1';
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('.product-image img').forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.3s ease';
    imageObserver.observe(img);
    // Simulate loading
    setTimeout(() => {
        img.style.opacity = '1';
    }, 100);
});

// ========================================
// SEARCH FUNCTIONALITY (if you add search)
// ========================================
function filterProducts(searchTerm) {
    const cards = document.querySelectorAll('.product-card');
    const term = searchTerm.toLowerCase();
    
    cards.forEach(card => {
        const title = card.querySelector('.product-title').textContent.toLowerCase();
        if (title.includes(term)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ========================================
// PRICE RANGE FILTER (if you add price filter)
// ========================================
function filterByPriceRange(min, max) {
    const cards = document.querySelectorAll('.product-card');
    
    cards.forEach(card => {
        const price = getPriceValue(card);
        if (price >= min && price <= max) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ========================================
// INITIALIZE ON PAGE LOAD
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('Product grid initialized');
    console.log('Total products:', productCards.length);
    
    // Set initial view
    const initialView = 'grid';
    document.querySelector(`[data-view="${initialView}"]`).classList.add('active');
});

// ========================================
// KEYBOARD SHORTCUTS (Optional)
// ========================================
document.addEventListener('keydown', (e) => {
    // Press 'G' for grid view
    if (e.key === 'g' || e.key === 'G') {
        document.querySelector('[data-view="grid"]').click();
    }
    // Press 'L' for list view
    if (e.key === 'l' || e.key === 'L') {
        document.querySelector('[data-view="list"]').click();
    }
});
// ========================================
// NEWSLETTER FORM SUBMISSION
// ========================================
const newsletterForm = document.getElementById('newsletterForm');
const emailInput = newsletterForm.querySelector('input[type="email"]');
const sendButton = newsletterForm.querySelector('.btn-send');

newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    
    if (validateEmail(email)) {
        // Show loading state
        sendButton.textContent = 'SENDING...';
        sendButton.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Success
            showNotification('Thank you! You have successfully subscribed to our newsletter.', 'success');
            emailInput.value = '';
            sendButton.textContent = 'SEND';
            sendButton.disabled = false;
            
            // You can add your actual API call here
            // Example:
            // fetch('/api/newsletter/subscribe', {
            //     method: 'POST',
            //     body: JSON.stringify({ email: email }),
            //     headers: { 'Content-Type': 'application/json' }
            // })
            // .then(response => response.json())
            // .then(data => {
            //     showNotification('Successfully subscribed!', 'success');
            //     emailInput.value = '';
            // })
            // .catch(error => {
            //     showNotification('Something went wrong. Please try again.', 'error');
            // })
            // .finally(() => {
            //     sendButton.textContent = 'SEND';
            //     sendButton.disabled = false;
            // });
            
        }, 1500);
    } else {
        showNotification('Please enter a valid email address.', 'error');
    }
});

// Email validation function
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ========================================
// NOTIFICATION SYSTEM
// ========================================
function showNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification-toast');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification-toast ${type}`;
    
    const icon = type === 'success' 
        ? '<i class="fas fa-check-circle"></i>' 
        : '<i class="fas fa-exclamation-circle"></i>';
    
    notification.innerHTML = `
        ${icon}
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 30px;
        right: 30px;
        background: ${type === 'success' ? '#4CAF50' : '#FF3D57'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 14px;
        font-weight: 500;
        animation: slideInRight 0.4s ease;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

// Add notification animations
if (!document.querySelector('#notificationStyles')) {
    const style = document.createElement('style');
    style.id = 'notificationStyles';
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ========================================
// SOCIAL MEDIA LINKS
// ========================================
const socialButtons = document.querySelectorAll('.social-btn');

socialButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const platform = this.classList[1]; // facebook, twitter, etc.
        console.log(`Opening ${platform} profile...`);
        
        // Add your social media links here
        // const socialLinks = {
        //     facebook: 'https://facebook.com/grogin',
        //     twitter: 'https://twitter.com/grogin',
        //     instagram: 'https://instagram.com/grogin',
        //     linkedin: 'https://linkedin.com/company/grogin'
        // };
        // window.open(socialLinks[platform], '_blank');
    });
});

// ========================================
// APP DOWNLOAD BUTTONS
// ========================================
const appButtons = document.querySelectorAll('.app-btn');

appButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const isGooglePlay = this.querySelector('img').alt.includes('Google Play');
        const platform = isGooglePlay ? 'Google Play' : 'App Store';
        
        console.log(`Redirecting to ${platform}...`);
        showNotification(`Redirecting to ${platform}...`, 'success');
        
        // Add your app store links here
        // if (isGooglePlay) {
        //     window.open('https://play.google.com/store/apps/details?id=com.grogin', '_blank');
        // } else {
        //     window.open('https://apps.apple.com/app/grogin/id123456789', '_blank');
        // }
    });
});

// ========================================
// FOOTER LINKS TRACKING
// ========================================
const footerLinks = document.querySelectorAll('.footer-links a');

footerLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        const linkText = this.textContent;
        console.log('Footer link clicked:', linkText);
        
        // Add analytics tracking here
        // gtag('event', 'footer_link_click', {
        //     'link_text': linkText,
        //     'link_url': this.href
        // });
    });
});

// ========================================
// CONTACT INFO CLICK TO COPY
// ========================================
const contactValues = document.querySelectorAll('.contact-value');

contactValues.forEach(contact => {
    contact.addEventListener('click', function(e) {
        if (this.href.includes('tel:') || this.href.includes('mailto:')) {
            return; // Let default behavior happen
        }
        
        e.preventDefault();
        const text = this.textContent;
        
        // Copy to clipboard
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                showNotification('Copied to clipboard!', 'success');
            });
        } else {
            // Fallback for older browsers
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            showNotification('Copied to clipboard!', 'success');
        }
    });
});

// ========================================
// SCROLL TO TOP FUNCTIONALITY
// ========================================
function createScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: #5D3891;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 18px;
        box-shadow: 0 4px 12px rgba(93, 58, 145, 0.3);
        z-index: 999;
        transition: all 0.3s;
    `;
    
    document.body.appendChild(scrollBtn);
    
    // Show/hide on scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'flex';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
    
    // Scroll to top on click
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect
    scrollBtn.addEventListener('mouseenter', () => {
        scrollBtn.style.background = '#4A2E73';
        scrollBtn.style.transform = 'translateY(-5px)';
    });
    
    scrollBtn.addEventListener('mouseleave', () => {
        scrollBtn.style.background = '#5D3891';
        scrollBtn.style.transform = 'translateY(0)';
    });
}

// ========================================
// EMAIL INPUT ENHANCEMENTS
// ========================================
emailInput.addEventListener('focus', function() {
    this.parentElement.style.boxShadow = '0 4px 16px rgba(93, 58, 145, 0.2)';
});

emailInput.addEventListener('blur', function() {
    this.parentElement.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
});

// Real-time email validation
emailInput.addEventListener('input', function() {
    const email = this.value.trim();
    if (email && !validateEmail(email)) {
        this.style.borderColor = '#FF3D57';
    } else {
        this.style.borderColor = '';
    }
});

// ========================================
// LAZY LOAD IMAGES
// ========================================
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ========================================
// INITIALIZE ON PAGE LOAD
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('Footer initialized');
    
    // Create scroll to top button
    createScrollToTop();
    
    // Initialize lazy loading
    lazyLoadImages();
    
    // Set current year in copyright (if needed)
    const currentYear = new Date().getFullYear();
    const copyrightText = document.querySelector('.copyright p');
    if (copyrightText) {
        copyrightText.innerHTML = copyrightText.innerHTML.replace('2024', currentYear);
    }
});

// ========================================
// KEYBOARD SHORTCUTS
// ========================================
document.addEventListener('keydown', function(e) {
    // Press Ctrl/Cmd + K to focus newsletter input
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        emailInput.focus();
    }
    
    // Press Escape to clear newsletter input
    if (e.key === 'Escape' && document.activeElement === emailInput) {
        emailInput.value = '';
        emailInput.blur();
    }
});

// ========================================
// PERFORMANCE TRACKING
// ========================================
window.addEventListener('load', function() {
    const loadTime = performance.now();
    console.log(`Footer loaded in ${loadTime.toFixed(2)}ms`);
});