// gsap-null-fix.js - Fix GSAP null element errors
(function() {
    // Run after DOM is loaded but before GSAP animations start
    window.addEventListener('DOMContentLoaded', function() {
        console.log("GSAP null protection applied");
        
        // Create safe versions of GSAP methods that handle null elements
        const originalGsapTo = gsap.to;
        const originalGsapFrom = gsap.from;
        const originalGsapFromTo = gsap.fromTo;
        const originalGsapSet = gsap.set;
        
        // Replace gsap.to with a version that checks for null elements
        gsap.to = function(targets, vars) {
            // Handle null/undefined targets
            if (!targets) {
                console.warn("GSAP tried to animate a null target");
                // Return a dummy tween to prevent errors
                return {
                    kill: function() {},
                    pause: function() {},
                    play: function() {},
                    progress: function() { return 0; },
                    restart: function() {},
                    reverse: function() {},
                    resume: function() {},
                    seek: function() {},
                    time: function() { return 0; },
                    timeScale: function() { return 1; },
                    totalDuration: function() { return 0; },
                    totalProgress: function() { return 0; },
                    totalTime: function() { return 0; }
                };
            }
            
            // Process targets to remove any null items
            let safeTargets = targets;
            
            if (Array.isArray(targets)) {
                safeTargets = targets.filter(item => item != null);
                if (safeTargets.length === 0) {
                    console.warn("GSAP tried to animate an array with all null items");
                    return {
                        kill: function() {},
                        pause: function() {},
                        play: function() {},
                        progress: function() { return 0; },
                        restart: function() {},
                        reverse: function() {},
                        resume: function() {},
                        seek: function() {},
                        time: function() { return 0; },
                        timeScale: function() { return 1; },
                        totalDuration: function() { return 0; },
                        totalProgress: function() { return 0; },
                        totalTime: function() { return 0; }
                    };
                }
            } else if (typeof targets === 'object' && targets.length) {
                // Handle NodeList or similar array-like objects
                const tempArray = Array.from(targets).filter(item => item != null);
                if (tempArray.length === 0) {
                    console.warn("GSAP tried to animate a NodeList with all null items");
                    return {
                        kill: function() {},
                        pause: function() {},
                        play: function() {},
                        progress: function() { return 0; },
                        restart: function() {},
                        reverse: function() {},
                        resume: function() {},
                        seek: function() {},
                        time: function() { return 0; },
                        timeScale: function() { return 1; },
                        totalDuration: function() { return 0; },
                        totalProgress: function() { return 0; },
                        totalTime: function() { return 0; }
                    };
                }
                safeTargets = tempArray;
            }
            
            // Call the original GSAP function with safe targets
            try {
                return originalGsapTo(safeTargets, vars);
            } catch (err) {
                console.warn("GSAP animation error:", err);
                return {
                    kill: function() {},
                    pause: function() {},
                    play: function() {},
                    progress: function() { return 0; },
                    restart: function() {},
                    reverse: function() {},
                    resume: function() {},
                    seek: function() {},
                    time: function() { return 0; },
                    timeScale: function() { return 1; },
                    totalDuration: function() { return 0; },
                    totalProgress: function() { return 0; },
                    totalTime: function() { return 0; }
                };
            }
        };
        
        // Replace gsap.from with a version that checks for null elements
        gsap.from = function(targets, vars) {
            if (!targets) {
                console.warn("GSAP tried to animate a null target");
                return {
                    kill: function() {},
                    pause: function() {},
                    play: function() {},
                    progress: function() { return 0; },
                    restart: function() {},
                    reverse: function() {},
                    resume: function() {},
                    seek: function() {},
                    time: function() { return 0; },
                    timeScale: function() { return 1; },
                    totalDuration: function() { return 0; },
                    totalProgress: function() { return 0; },
                    totalTime: function() { return 0; }
                };
            }
            
            let safeTargets = targets;
            
            if (Array.isArray(targets)) {
                safeTargets = targets.filter(item => item != null);
                if (safeTargets.length === 0) {
                    console.warn("GSAP tried to animate an array with all null items");
                    return {
                        kill: function() {},
                        pause: function() {},
                        play: function() {},
                        progress: function() { return 0; },
                        restart: function() {},
                        reverse: function() {},
                        resume: function() {},
                        seek: function() {},
                        time: function() { return 0; },
                        timeScale: function() { return 1; },
                        totalDuration: function() { return 0; },
                        totalProgress: function() { return 0; },
                        totalTime: function() { return 0; }
                    };
                }
            } else if (typeof targets === 'object' && targets.length) {
                const tempArray = Array.from(targets).filter(item => item != null);
                if (tempArray.length === 0) {
                    console.warn("GSAP tried to animate a NodeList with all null items");
                    return {
                        kill: function() {},
                        pause: function() {},
                        play: function() {},
                        progress: function() { return 0; },
                        restart: function() {},
                        reverse: function() {},
                        resume: function() {},
                        seek: function() {},
                        time: function() { return 0; },
                        timeScale: function() { return 1; },
                        totalDuration: function() { return 0; },
                        totalProgress: function() { return 0; },
                        totalTime: function() { return 0; }
                    };
                }
                safeTargets = tempArray;
            }
            
            try {
                return originalGsapFrom(safeTargets, vars);
            } catch (err) {
                console.warn("GSAP animation error:", err);
                return {
                    kill: function() {},
                    pause: function() {},
                    play: function() {},
                    progress: function() { return 0; },
                    restart: function() {},
                    reverse: function() {},
                    resume: function() {},
                    seek: function() {},
                    time: function() { return 0; },
                    timeScale: function() { return 1; },
                    totalDuration: function() { return 0; },
                    totalProgress: function() { return 0; },
                    totalTime: function() { return 0; }
                };
            }
        };
        
        // Replace gsap.fromTo with a version that checks for null elements
        gsap.fromTo = function(targets, fromVars, toVars) {
            if (!targets) {
                console.warn("GSAP tried to animate a null target");
                return {
                    kill: function() {},
                    pause: function() {},
                    play: function() {},
                    progress: function() { return 0; },
                    restart: function() {},
                    reverse: function() {},
                    resume: function() {},
                    seek: function() {},
                    time: function() { return 0; },
                    timeScale: function() { return 1; },
                    totalDuration: function() { return 0; },
                    totalProgress: function() { return 0; },
                    totalTime: function() { return 0; }
                };
            }
            
            let safeTargets = targets;
            
            if (Array.isArray(targets)) {
                safeTargets = targets.filter(item => item != null);
                if (safeTargets.length === 0) {
                    console.warn("GSAP tried to animate an array with all null items");
                    return {
                        kill: function() {},
                        pause: function() {},
                        play: function() {},
                        progress: function() { return 0; },
                        restart: function() {},
                        reverse: function() {},
                        resume: function() {},
                        seek: function() {},
                        time: function() { return 0; },
                        timeScale: function() { return 1; },
                        totalDuration: function() { return 0; },
                        totalProgress: function() { return 0; },
                        totalTime: function() { return 0; }
                    };
                }
            } else if (typeof targets === 'object' && targets.length) {
                const tempArray = Array.from(targets).filter(item => item != null);
                if (tempArray.length === 0) {
                    console.warn("GSAP tried to animate a NodeList with all null items");
                    return {
                        kill: function() {},
                        pause: function() {},
                        play: function() {},
                        progress: function() { return 0; },
                        restart: function() {},
                        reverse: function() {},
                        resume: function() {},
                        seek: function() {},
                        time: function() { return 0; },
                        timeScale: function() { return 1; },
                        totalDuration: function() { return 0; },
                        totalProgress: function() { return 0; },
                        totalTime: function() { return 0; }
                    };
                }
                safeTargets = tempArray;
            }
            
            try {
                return originalGsapFromTo(safeTargets, fromVars, toVars);
            } catch (err) {
                console.warn("GSAP animation error:", err);
                return {
                    kill: function() {},
                    pause: function() {},
                    play: function() {},
                    progress: function() { return 0; },
                    restart: function() {},
                    reverse: function() {},
                    resume: function() {},
                    seek: function() {},
                    time: function() { return 0; },
                    timeScale: function() { return 1; },
                    totalDuration: function() { return 0; },
                    totalProgress: function() { return 0; },
                    totalTime: function() { return 0; }
                };
            }
        };
        
        // Replace gsap.set with a version that checks for null elements
        gsap.set = function(targets, vars) {
            if (!targets) {
                console.warn("GSAP tried to set properties on a null target");
                return;
            }
            
            let safeTargets = targets;
            
            if (Array.isArray(targets)) {
                safeTargets = targets.filter(item => item != null);
                if (safeTargets.length === 0) {
                    console.warn("GSAP tried to set properties on an array with all null items");
                    return;
                }
            } else if (typeof targets === 'object' && targets.length) {
                const tempArray = Array.from(targets).filter(item => item != null);
                if (tempArray.length === 0) {
                    console.warn("GSAP tried to set properties on a NodeList with all null items");
                    return;
                }
                safeTargets = tempArray;
            }
            
            try {
                return originalGsapSet(safeTargets, vars);
            } catch (err) {
                console.warn("GSAP set error:", err);
            }
        };
        
        // Also fix Timeline's add method to handle null elements
        if (gsap.core && gsap.core.Timeline) {
            const originalAdd = gsap.core.Timeline.prototype.add;
            
            gsap.core.Timeline.prototype.add = function(child, position) {
                if (!child) {
                    console.warn("Timeline tried to add a null child");
                    return this;
                }
                
                try {
                    return originalAdd.call(this, child, position);
                } catch (err) {
                    console.warn("Timeline add error:", err);
                    return this;
                }
            };
        }
        
        console.log("GSAP null protection complete");
    });
})();