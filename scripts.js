function loadAboutMe() {
    fetch("get_about.php")
    .then(response => response.text())
    .then(data => {
        let parser = new DOMParser();
        let xml = parser.parseFromString(data, "text/xml");
        document.getElementById("welcome-name").textContent = xml.getElementsByTagName("name")[0].textContent;
        document.getElementById("welcome-title").textContent = xml.getElementsByTagName("title")[0].textContent;
        document.getElementById("bio").textContent = xml.getElementsByTagName("bio")[0].textContent;
    })
    .catch(err => console.log("Error loading About:", err));
}

function loadSkills() {
    fetch("get_skills.php")
    .then(response => response.text())
    .then(data => {
        let parser = new DOMParser();
        let xml = parser.parseFromString(data, "text/xml");
        let skills = xml.getElementsByTagName("skill");
        let list = document.getElementById("skills-list");
        list.innerHTML = ""; 
        for (let i = 0; i < skills.length; i++) {
            let li = document.createElement("li");
            li.textContent = skills[i].textContent;
            list.appendChild(li);
        }
    })
    .catch(err => console.log("Error loading Skills:", err));
}

function loadProjects() {
    fetch("get_projects.php")
    .then(response => response.text())
    .then(data => {
        let parser = new DOMParser();
        let xml = parser.parseFromString(data, "text/xml");
        let projects = xml.getElementsByTagName("project");
        let container = document.getElementById("projects-container");
        container.innerHTML = ""; 
        
        for (let i = 0; i < projects.length; i++) {
            let name = projects[i].getElementsByTagName("name")[0].textContent;
            let desc = projects[i].getElementsByTagName("desc")[0].textContent;
            let image = projects[i].getElementsByTagName("image")[0].textContent;
            
            let div = document.createElement("div");
            div.className = "card project-item"; 
            div.innerHTML = `
                <img src="${image}" alt="${name}">
                <h3 style="color: var(--primary-color);">${name}</h3>
                <p>${desc}</p>
            `;
            container.appendChild(div);
            
        }
    })
    .catch(err => console.log("Error loading Projects:", err));
}

const toggleBtn = document.getElementById('theme-toggle');
if (toggleBtn) {
    toggleBtn.onclick = () => {
        document.body.classList.toggle('dark-mode');
    };
}

const menuIcon = document.getElementById('menu-icon');
const navLinks = document.getElementById('nav-links');

if (menuIcon && navLinks) {
    menuIcon.addEventListener('click', (e) => {
        e.stopPropagation(); 
        navLinks.classList.toggle('active');
        menuIcon.style.transform = navLinks.classList.contains('active') ? 'rotate(90deg)' : 'rotate(0deg)';
    });

    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !menuIcon.contains(e.target)) {
            navLinks.classList.remove('active');
            menuIcon.style.transform = 'rotate(0deg)';
        }
    });
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});

document.querySelectorAll('.card').forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "all 0.6s ease-out";
    observer.observe(el);
});

document.addEventListener('scroll', () => {
    document.querySelectorAll('.card').forEach(card => {
        const rect = card.getBoundingClientRect();
        if(rect.top < window.innerHeight) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});


window.onload = () => {
    loadAboutMe();
    loadSkills();
    loadProjects();
};