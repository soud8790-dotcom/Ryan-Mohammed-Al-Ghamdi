(function(){
    function applyTheme(theme){
        if(theme === 'dark') document.body.classList.add('dark');
        else document.body.classList.remove('dark');
    }
    document.addEventListener('DOMContentLoaded', function(){
        var saved = localStorage.getItem('theme') || 'light';
        applyTheme(saved);
        var btn = document.getElementById('theme-toggle');
        if(btn){
            btn.addEventListener('click', function(){
                var current = document.body.classList.contains('dark') ? 'dark' : 'light';
                var next = current === 'dark' ? 'light' : 'dark';
                applyTheme(next);
                localStorage.setItem('theme', next);
            });
        }
    });
})();
