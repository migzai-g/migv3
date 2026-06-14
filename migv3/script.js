
        const face = document.getElementById('face');
        const open  = '(˶ᵔ ᵕ ᵔ˶) / mig';
        const shut  = '(˶- ᵕ -˶) / mig';

        function doBlink() {
            face.textContent = shut;
            setTimeout(() => face.textContent = open, 120);
        }

        function sched() {
            setTimeout(() => {
                doBlink();
                if (Math.random() < 0.3) setTimeout(doBlink, 260);
                sched();
            }, 3000 + Math.random() * 5000);
        }
        sched();