console.log("David's Portfolio Loaded");

// Optional: Smooth scroll or subtle parallax can be added here
document.addEventListener('DOMContentLoaded', () => {
    // Parallax effect for lines?
    document.addEventListener('mousemove', (e) => {
        const lines = document.querySelectorAll('.line');
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        lines.forEach(line => {
            // Very subtle movement
            const moveX = (x - 0.5) * 10;
            const moveY = (y - 0.5) * 10;
            line.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });
});
