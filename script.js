// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }

    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;

        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Disable submit button and show loading state
            submitButton.disabled = true;
            submitButton.textContent = 'Sending...';

            // Get form values
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };

            try {
                // Send form data to server
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData)
                });

                const data = await response.json();

                if (data.success) {
                    // Show success message
                    alert('Thank you for your message! We will get back to you soon.');
                    // Reset form
                    contactForm.reset();
                } else {
                    // Show error message
                    alert('Error: ' + data.message);
                }
            } catch (error) {
                console.error('Error:', error);
                alert('There was an error sending your message. Please try again later or contact us directly at info@liveempowered.com');
            } finally {
                // Re-enable submit button
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
            }
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Instagram Embed - Load latest post
    const instagramEmbed = document.getElementById('instagramEmbed');
    if (instagramEmbed) {
        loadInstagramPost();
    }
});

// Function to load Instagram post using oEmbed API
async function loadInstagramPost() {
    const embedContainer = document.getElementById('instagramEmbed');
    if (!embedContainer) return;

    const username = 'liveempoweredutah';
    
    try {
        // Default latest Instagram post URL
        const defaultPostUrl = 'https://www.instagram.com/p/DSLohmLj7PJ/?hl=en';
        
        // Try to get latest post URL from server
        let postUrl = localStorage.getItem('latestInstagramPost');
        
        // If no local storage, try to fetch from server
        if (!postUrl) {
            try {
                const response = await fetch('/api/instagram/latest');
                const data = await response.json();
                
                if (data.success && data.postUrl) {
                    postUrl = data.postUrl;
                    localStorage.setItem('latestInstagramPost', postUrl);
                } else {
                    // Use default post URL
                    postUrl = defaultPostUrl;
                    localStorage.setItem('latestInstagramPost', postUrl);
                }
            } catch (error) {
                console.error('Error fetching from server:', error);
                // Use default post URL as fallback
                postUrl = defaultPostUrl;
                localStorage.setItem('latestInstagramPost', postUrl);
            }
        }
        
        // Validate post URL format and extract post ID
        if (!postUrl || !postUrl.includes('instagram.com/p/')) {
            showInstagramFallback(embedContainer, username);
            return;
        }
        
        // Extract post ID from URL
        const postIdMatch = postUrl.match(/\/p\/([^\/\?]+)/);
        if (!postIdMatch) {
            showInstagramFallback(embedContainer, username);
            return;
        }
        
        const postId = postIdMatch[1];
        
        // Create Instagram embed using blockquote (Instagram's official method)
        embedContainer.innerHTML = `
            <blockquote class="instagram-media" 
                data-instgrm-permalink="${postUrl}" 
                data-instgrm-version="14"
                style="background:#FFF; border:0; border-radius:12px; box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15); margin: 1px; max-width:540px; min-width:326px; padding:0; width:calc(100% - 2px);">
                <div style="padding:16px;">
                    <a href="${postUrl}" style="background:#FFFFFF; line-height:0; padding:0 0; text-align:center; text-decoration:none; width:100%;" target="_blank">
                        <div style="display: flex; flex-direction: row; align-items: center;">
                            <div style="background-color: #F4F4F4; border-radius: 50%; flex-grow: 0; height: 40px; margin-right: 14px; width: 40px;"></div>
                            <div style="display: flex; flex-direction: column; flex-grow: 1; justify-content: center;">
                                <div style="background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; margin-bottom: 6px; width: 100px;"></div>
                                <div style="background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; width: 60px;"></div>
                            </div>
                        </div>
                        <div style="padding: 19% 0;"></div>
                        <div style="display:block; height:50px; margin:0 auto 12px; width:50px;">
                            <svg width="50px" height="50px" viewBox="0 0 60 60" version="1.1">
                                <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
                                    <g transform="translate(-511.000000, -20.000000)" fill="#000000">
                                        <path d="M556.869,30.41 C554.814,30.41 553.148,32.076 553.148,34.131 C553.148,36.186 554.814,37.852 556.869,37.852 C558.924,37.852 560.59,36.186 560.59,34.131 C560.59,32.076 558.924,30.41 556.869,30.41 M541,60.657 C535.114,60.657 530.342,55.887 530.342,50 C530.342,44.114 535.114,39.342 541,39.342 C546.887,39.342 551.658,44.114 551.658,50 C551.658,55.887 546.887,60.657 541,60.657 M541,33.886 C532.1,33.886 524.886,41.1 524.886,50 C524.886,58.899 532.1,66.113 541,66.113 C549.9,66.113 557.115,58.899 557.115,50 C557.115,41.1 549.9,33.886 541,33.886 M565.378,62.101 C565.244,65.022 564.756,66.606 564.346,67.663 C563.803,69.06 563.154,70.057 562.106,71.106 C561.058,72.155 560.06,72.803 558.662,73.347 C557.607,73.757 556.021,74.244 553.102,74.378 C549.944,74.521 548.997,74.552 541,74.552 C533.003,74.552 532.056,74.521 528.898,74.378 C525.979,74.244 524.393,73.757 523.338,73.347 C521.94,72.803 520.942,72.155 519.894,71.106 C518.846,70.057 518.197,69.06 517.654,67.663 C517.244,66.606 516.755,65.022 516.623,62.101 C516.479,58.943 516.448,57.995 516.448,50 C516.448,42.005 516.479,41.057 516.623,37.899 C516.755,34.978 517.244,33.391 517.654,32.338 C518.197,30.938 518.846,29.942 519.894,28.894 C520.942,27.846 521.94,27.196 523.338,26.654 C524.393,26.244 525.979,25.756 528.898,25.623 C532.057,25.479 533.004,25.448 541,25.448 C548.997,25.448 549.943,25.479 553.102,25.623 C556.021,25.756 557.607,26.244 558.662,26.654 C560.06,27.196 561.058,27.846 562.106,28.894 C563.154,29.942 563.803,30.938 564.346,32.338 C564.756,33.391 565.244,34.978 565.378,37.899 C565.522,41.057 565.552,42.005 565.552,50 C565.552,57.995 565.522,58.943 565.378,62.101 M570.82,37.631 C570.674,34.438 570.167,32.258 569.425,30.349 C568.659,28.377 567.633,26.702 565.965,25.035 C564.297,23.368 562.623,22.342 560.652,21.575 C558.743,20.833 556.562,20.326 553.369,20.18 C550.169,20.033 549.148,20 541,20 C532.853,20 531.831,20.033 528.631,20.18 C525.438,20.326 523.257,20.833 521.349,21.575 C519.376,22.342 517.703,23.368 516.035,25.035 C514.368,26.702 513.342,28.377 512.574,30.349 C511.834,32.258 511.327,34.438 511.181,37.631 C511.035,40.831 511,41.851 511,50 C511,58.147 511.035,59.17 511.181,62.369 C511.327,65.562 511.834,67.743 512.574,69.651 C513.342,71.625 514.368,73.296 516.035,74.965 C517.703,76.634 519.376,77.658 521.349,78.425 C523.257,79.167 525.438,79.673 528.631,79.82 C531.831,79.965 532.853,80.001 541,80.001 C549.148,80.001 550.169,79.965 553.369,79.82 C556.562,79.673 558.743,79.167 560.652,78.425 C562.623,77.658 564.297,76.634 565.965,74.965 C567.633,73.296 568.659,71.625 569.425,69.651 C570.167,67.743 570.674,65.562 570.82,62.369 C570.966,59.17 571,58.147 571,50 C571,41.851 570.966,40.831 570.82,37.631"></path>
                                    </g>
                                </g>
                            </svg>
                        </div>
                        <div style="padding-top: 8px;">
                            <div style="color:#3897f0; font-family:Arial,sans-serif; font-size:14px; font-style:normal; font-weight:550; line-height:18px;">View this post on Instagram</div>
                        </div>
                        <div style="padding: 12.5% 0;"></div>
                    </a>
                    <p style="color:#c9c8cd; font-family:Arial,sans-serif; font-size:14px; line-height:17px; margin-bottom:0; margin-top:8px; overflow:hidden; padding:8px 0 7px; text-align:center; text-overflow:ellipsis; white-space:nowrap;">
                        <a href="${postUrl}" style="color:#c9c8cd; font-family:Arial,sans-serif; font-size:14px; font-style:normal; font-weight:normal; line-height:17px; text-decoration:none;" target="_blank">A post shared by Live Empowered (@liveempoweredutah)</a>
                    </p>
                </div>
            </blockquote>
        `;
        
        // Process the embed with Instagram's script
        // Wait a bit to ensure the DOM is updated
        setTimeout(function() {
            if (window.instgrm && window.instgrm.Embeds) {
                window.instgrm.Embeds.process();
            } else {
                // If script not loaded yet, wait and try again
                setTimeout(function() {
                    if (window.instgrm && window.instgrm.Embeds) {
                        window.instgrm.Embeds.process();
                    } else {
                        // Last attempt - reload the script
                        const script = document.createElement('script');
                        script.async = true;
                        script.src = 'https://www.instagram.com/embed.js';
                        script.onload = function() {
                            setTimeout(function() {
                                if (window.instgrm && window.instgrm.Embeds) {
                                    window.instgrm.Embeds.process();
                                }
                            }, 200);
                        };
                        document.body.appendChild(script);
                    }
                }, 500);
            }
        }, 100);
        
    } catch (error) {
        console.error('Error loading Instagram embed:', error);
        showInstagramFallback(embedContainer, username);
    }
}

function showInstagramFallback(container, username) {
    container.innerHTML = `
        <div class="instagram-setup-instructions">
            <p><strong>To display your latest Instagram post:</strong></p>
            <ol>
                <li>Visit <a href="https://www.instagram.com/${username}/" target="_blank">your Instagram profile</a></li>
                <li>Click on your most recent post</li>
                <li>Copy the URL from your browser's address bar</li>
                <li>Open your browser's console (F12) and run:</li>
            </ol>
            <code>updateInstagramPost('YOUR_POST_URL_HERE')</code>
            <p style="margin-top: 20px;">
                <a href="https://www.instagram.com/${username}/?hl=en" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                    Visit Our Instagram
                </a>
            </p>
        </div>
    `;
}

// Function to update the latest Instagram post URL
// Call this function with a post URL to update the embedded post
// Example: updateInstagramPost('https://www.instagram.com/p/ABC123/')
// You can call this from the browser console to update the post
function updateInstagramPost(postUrl) {
    if (postUrl && postUrl.includes('instagram.com/p/')) {
        localStorage.setItem('latestInstagramPost', postUrl);
        loadInstagramPost();
        console.log('Instagram post updated!');
    } else {
        console.error('Invalid Instagram post URL. Format: https://www.instagram.com/p/POST_ID/');
    }
}

// Auto-refresh Instagram post every hour (optional)
// Uncomment the line below to enable auto-refresh
// setInterval(loadInstagramPost, 3600000); // 1 hour in milliseconds

