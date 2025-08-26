document.addEventListener('DOMContentLoaded', () => {
    // Footer HTML with Tailwind CSS, smaller padding (py-3), smaller fonts, tighter spacing
    const footerHTML = `
        <footer class="bg-gray-800 text-white py-3">
            <div class="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-4">
                <div class="footer-section">
                    <h3 class="text-sm font-semibold mb-2">Festivals of Nepal</h3>
                    <p class="text-gray-300 text-xs">Discover the vibrant festivals and culture of Nepal.</p>
                </div>
                <div class="footer-section">
                    <h3 class="text-sm font-semibold mb-2">Quick Links</h3>
                    <ul class="space-y-0.5">
                        <li><a href="index.html" class="footer-link text-gray-300 hover:text-yellow-400 text-xs">Home</a></li>
                        <li><a href="Dashain.html" class="footer-link text-gray-300 hover:text-yellow-400 text-xs">Dashain</a></li>
                        <li><a href="Tihar.html" class="footer-link text-gray-300 hover:text-yellow-400 text-xs">Tihar</a></li>
                        <li><a href="Chhath.html" class="footer-link text-gray-300 hover:text-yellow-400 text-xs">Chhath</a></li>
                        <li><a href="gallery.html" class="footer-link text-gray-300 hover:text-yellow-400 text-xs">Gallery</a></li>
                        <li><a href="contact.html" class="footer-link text-gray-300 hover:text-yellow-400 text-xs">Contact</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h3 class="text-sm font-semibold mb-2">Contact Us</h3>
                    <p class="text-gray-300 text-xs">Email: info@festivalsofnepal.com</p>
                    <p class="text-gray-300 text-xs">Phone: +977 123 456 789</p>
                    <p class="text-gray-300 text-xs">Address: Kathmandu, Nepal</p>
                </div>
                <div class="footer-section">
                    <h3 class="text-sm font-semibold mb-2">Follow Us</h3>
                    <ul class="space-y-0.5">
                        <li><a href="https://facebook.com" target="_blank" class="footer-link text-gray-300 hover:text-yellow-400 text-xs">Facebook</a></li>
                        <li><a href="https://twitter.com" target="_blank" class="footer-link text-gray-300 hover:text-yellow-400 text-xs">Twitter</a></li>
                        <li><a href="https://instagram.com" target="_blank" class="footer-link text-gray-300 hover:text-yellow-400 text-xs">Instagram</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h3 class="text-sm font-semibold mb-2">Newsletter</h3>
                    <form>
                        <input type="email" placeholder="Enter your email" required class="w-full p-1 mb-1 rounded border border-gray-600 bg-gray-700 text-white text-xs">
                        <button type="submit" class="pulse bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 text-xs">Subscribe</button>
                    </form>
                </div>
            </div>
            <div class="mt-4 pt-2 border-t border-gray-600 text-center">
                <p class="text-xs">&copy; 2025 Festivals of Nepal. All rights reserved. | <a href="privacy.html" class="footer-link text-gray-300 hover:text-yellow-400 text-xs">Privacy Policy</a> | <a href="terms.html" class="footer-link text-gray-300 hover:text-yellow-400 text-xs">Terms of Service</a></p>
            </div>
        </footer>
    `;

    // Inject footer
    document.getElementById('footer').innerHTML = footerHTML;
});