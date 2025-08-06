(function() {
    window.addEventListener('load', function() {
        // Mobile detection
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768;
        if (!isMobile) return;
        
        console.log("HARD Mobile fix applied");
        
        // STEP 1: COMPLETELY BLOCK ALL SCROLLING
        // Prevent ALL possible scrolling methods
        document.addEventListener('scroll', function(e) {
            e.preventDefault();
            window.scrollTo(0, 0);
            return false;
        }, { capture: true, passive: false });
        
        document.addEventListener('touchmove', function(e) {
            // Allow scrolling only in Point Zero experience
            const pzExperience = document.querySelector('.point-zero-experience');
            if (pzExperience && pzExperience.style.opacity === '1') return;
            
            e.preventDefault();
            return false;
        }, { capture: true, passive: false });
        
        document.addEventListener('mousewheel', function(e) {
            e.preventDefault();
            return false;
        }, { capture: true, passive: false });
        
        document.addEventListener('DOMMouseScroll', function(e) {
            e.preventDefault();
            return false;
        }, { capture: true, passive: false });
        
        // STEP 2: Force body styles to prevent elastic scrolling
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.width = '100%';
        document.body.style.height = '100%';
        document.body.style.top = '0';
        document.body.style.left = '0';
        document.documentElement.style.overflow = 'hidden';
        document.documentElement.style.position = 'fixed';
        document.documentElement.style.width = '100%';
        document.documentElement.style.height = '100%';
        document.documentElement.style.top = '0';
        document.documentElement.style.left = '0';
        document.documentElement.style.overscrollBehavior = 'none';
        document.body.style.overscrollBehavior = 'none';
        
        // STEP 3: Add our own touch handler that only responds to large swipes
        let startY = 0;
        let lastSwipeTime = 0;
        const swipeCooldown = 1500; // Very long cooldown
        
        document.addEventListener('touchstart', function(e) {
            const pzExperience = document.querySelector('.point-zero-experience');
            if (pzExperience && pzExperience.style.opacity === '1') return;
            
            startY = e.touches[0].clientY;
        }, { capture: true, passive: true });
        
        document.addEventListener('touchend', function(e) {
            const pzExperience = document.querySelector('.point-zero-experience');
            if (pzExperience && pzExperience.style.opacity === '1') return;
            
            const now = Date.now();
            if (now - lastSwipeTime < swipeCooldown) return;
            
            const endY = e.changedTouches[0].clientY;
            const diff = startY - endY;
            
            // Higher threshold (100px) for intentional swipes
            if (Math.abs(diff) > 100) {
                lastSwipeTime = now;
                
                // Get current card index and determine direction
                const cards = document.querySelectorAll('.card');
                let currentIndex = 0;
                
                // Find the currently visible card
                for (let i = 0; i < cards.length; i++) {
                    if (window.getComputedStyle(cards[i]).opacity > 0.5) {
                        currentIndex = i;
                        break;
                    }
                }
                
                // Direction: 1 = down, -1 = up
                const direction = diff > 0 ? 1 : -1;
                let targetIndex = currentIndex + direction;
                targetIndex = Math.max(0, Math.min(cards.length - 1, targetIndex));
                
                // Don't do anything if we're already at the boundary
                if (targetIndex === currentIndex) return;
                
                // Find the actual function name by checking what exists
                if (typeof window.moveToCard === 'function') {
                    window.moveToCard(targetIndex);
                } else if (typeof moveToCard === 'function') {
                    moveToCard(targetIndex);
                } else {
                    console.error("moveToCard function not found!");
                }
            }
        }, { capture: true, passive: true });
        
        // Add a meta tag to disable viewport scaling/zooming
        const meta = document.createElement('meta');
        meta.name = 'viewport';
        meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
        document.getElementsByTagName('head')[0].appendChild(meta);
        
        console.log("Hard mobile fix complete");
    });
})();