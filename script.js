document.addEventListener('DOMContentLoaded', () => {

    const mainContent = document.getElementById('main-content');
    const sidebarNavItems = document.querySelectorAll('.sidebar-nav .nav-item');
    const logo = document.querySelector('.logo');
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    const mouseLight = document.querySelector('.mouse-light');

    document.addEventListener('mousemove', e => {
        mouseLight.style.left = `${e.clientX}px`;
        mouseLight.style.top = `${e.clientY}px`;
    });

    const database = {
        categories: {
            "university": {
                name: "University Courses",
                courses: {
                    "makaut": {
                        name: "MAKAUT (WBUT)",
                        thumb: "https://upload.wikimedia.org/wikipedia/en/thumb/3/37/Maulana_Abul_Kalam_Azad_University_of_Technology_Logo.svg/1200px-Maulana_Abul_Kalam_Azad_University_of_Technology_Logo.svg.png",
                        semesters: {
                            "sem1": { name: "1st Semester", subjects: { "physics": { name: "Physics 1", price: 0, chapters: ["Mechanics", "Optics", "Electromagnetism"] }, "maths1": { name: "Mathematics 1", price: 0, chapters: ["Calculus", "Algebra", "Trigonometry"] } } },
                            "sem2": { name: "2nd Semester", subjects: { "chemistry": { name: "Chemistry", price: 0, chapters: ["Atomic Structure", "Chemical Bonding"] }, "maths2": { name: "Mathematics 2", price: 0, chapters: ["Differential Equations", "Vector Calculus"] } } },
                            "sem3": {
                                name: "3rd Semester",
                                subjects: {
                                    "dsa": {
                                        name: "Data Structures & Algo", price: 0, thumb: "https://i.ytimg.com/vi/5_5oE5lgrhw/maxresdefault.jpg", chapters: ["Arrays", "Linked Lists", "Stacks & Queues", "Trees"],
                                        notes: "AI notes on DSA covering asymptotic analysis, sorting algorithms, and tree traversal methods.",
                                        videoId: 'UL1ItURhK-k',
                                        playlist: [
                                            { id: 'UL1ItURhK-k', title: 'MATRIX - I | Fundamentals of A Matrix | MAKAUT | 3rd Semester' },
                                            { id: 'another_video_id_1', title: 'Lecture 2: Vector Spaces (Sample)' },
                                        ],
                                        organizer: { cost: 200, chapters: 10 },
                                        mockTest: { cost: 100, tests: 10 }
                                    },
                                    "oop": { name: "Object Oriented Prog.", price: 0, thumb: "https://i.ytimg.com/vi/yOTU8hcVmmk/maxresdefault.jpg", chapters: ["Classes & Objects", "Inheritance", "Polymorphism"], notes: "AI notes on OOP principles..." },
                                    "coa": { name: "Computer Organization", price: 0, thumb: "https://i.ytimg.com/vi/DsK35f8wyUw/maxresdefault.jpg", chapters: ["Instruction Sets", "Memory Hierarchy", "Pipelining"], notes: "AI notes on COA..." },
                                    "la": {
                                        name: "Linear Algebra", price: 0, thumb: "https://i.ytimg.com/vi/W4ZlMfTbGrQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLD0vFynoIqif6gp_i6eUhMcbfEpqw",
                                        videoId: 'W4ZlMfTbGrQ',
                                        playlist: [ { id: 'W4ZlMfTbGrQ', title: 'Linear Algebra Intro' } ],
                                        notes: "AI notes on Linear Algebra explaining vector spaces, matrix operations, and their applications.",
                                        organizer: { cost: 200, chapters: 10 },
                                        mockTest: { cost: 100, tests: 10 }
                                    }
                                }
                            },
                            "sem4": { name: "4th Semester", subjects: { "dbms": { name: "Database Management", price: 0, chapters: ["SQL Basics", "Normalization", "Transactions"] }, "os": { name: "Operating Systems", price: 0, chapters: ["Processes & Threads", "Memory Management"] } } },
                            "sem5": { name: "5th Semester", subjects: { "cn": { name: "Computer Networks", price: 0, chapters: ["OSI Model", "TCP/IP", "Routing Algorithms"] }, "se": { name: "Software Engineering", price: 0, chapters: ["SDLC", "Agile Methodologies"] } } },
                            "sem6": { name: "6th Semester", subjects: { "ai": { name: "Artificial Intelligence", price: 0, chapters: ["Search Algorithms", "Knowledge Representation"] }, "cd": { name: "Compiler Design", price: 0, chapters: ["Lexical Analysis", "Syntax Analysis"] } } },
                            "sem7": { name: "7th Semester", subjects: { "ml": { name: "Machine Learning", price: 0, chapters: ["Supervised Learning", "Unsupervised Learning"] }, "iot": { name: "Internet of Things", price: 0, chapters: ["Intro to IoT", "IoT Architecture"] } } },
                            "sem8": { name: "8th Semester", subjects: { "bigdata": { name: "Big Data Analytics", price: 0, chapters: ["Hadoop", "Spark"] }, "cyber": { name: "Cyber Security", price: 0, chapters: ["Cryptography", "Network Security"] } } }
                        }
                    },
                    "books": {
                        name: "Free Engineering Books",
                        thumb: "https://collegeinfogeek.com/wp-content/uploads/2018/11/Essential-Books.jpg",
                        isFeatured: true,
                        disciplines: {
                            "firstyear": {
                                name: "1st Year (Common to All)",
                                subjects: ["MA101 – Engineering Mathematics I", "PH102 – Engineering Physics", "CH103 – Engineering Chemistry", "EE104 – Basic Electrical Engineering", "EC105 – Basic Electronics Engineering", "ME106 – Engineering Mechanics", "CS107 – Programming in C / Python", "CE108 – Engineering Graphics", "HS109 – Communication Skills", "EV110 – Environmental Science"]
                            },
                            "cse": {
                                name: "CSE (Core Subjects)",
                                subjects: ["CS201 – Data Structures", "CS202 – Computer Organization", "CS203 – Operating Systems", "CS204 – DBMS", "CS205 – Computer Networks", "CS301 – Theory of Computation", "CS302 – Compiler Design", "CS303 – Software Engineering", "CS304 – Artificial Intelligence", "CS401 – Machine Learning", "CS402 – Cloud Computing"]
                            },
                            "ece": {
                                name: "ECE (Core Subjects)",
                                subjects: ["EC201 – Signals & Systems", "EC202 – Digital Electronics", "EC203 – Analog Circuits", "EC301 – Communication Systems", "EC302 – VLSI Design", "EC303 – Microprocessors & Microcontrollers", "EC401 – Antennas & Wave Propagation", "EC402 – Embedded Systems"]
                            },
                            "mech": {
                                name: "Mechanical Engineering",
                                subjects: ["ME201 – Engineering Thermodynamics", "ME202 – Strength of Materials", "ME203 – Fluid Mechanics", "ME301 – Theory of Machines", "ME302 – Machine Design", "ME401 – Heat & Mass Transfer", "ME402 – Robotics & Automation"]
                            },
                            "civil": {
                                name: "Civil Engineering",
                                subjects: ["CE201 – Engineering Geology", "CE202 – Surveying", "CE301 – Structural Analysis", "CE302 – Concrete Technology", "CE303 – Geotechnical Engineering", "CE401 – Transportation Engineering", "CE402 – Environmental Engineering"]
                            }
                        }
                    },
                    "mumbai": { name: "Mumbai University", thumb: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsKBqsqoJk8J6vZD6VaW25o24BjTY6u4pV-g&s", semesters: { "sem1": { name: "1st Semester", subjects: { "chemistry": { name: "Eng. Chemistry", price: 0, chapters: ["Polymers", "Thermodynamics"] }, "evs": { name: "Environmental Sci.", price: 0, chapters: ["Ecosystems", "Pollution"] } } } } },
                    "ipu": { name: "IP University (GGSIPU)", thumb: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b8/GGSIU_logo.svg/1200px-GGSIU_logo.svg.png", semesters: { "sem1": { name: "1st Semester", subjects: { "commskills": { name: "Communication Skills", price: 0, chapters: ["Verbal", "Written"] }, "appliedmaths": { name: "Applied Mathematics", price: 0, chapters: ["Matrices", "Diff. Equations"] } } } } },
                    "aktu": { name: "AKTU", thumb: "https://upload.wikimedia.org/wikipedia/en/9/98/Dr._A.P.J._Abdul_Kalam_Technical_University_logo.png", semesters: { "sem1": { name: "1st Semester", subjects: { "cprog": { name: "C Programming", price: 0, chapters: ["Basics", "Pointers"] }, "engmech": { name: "Engineering Mechanics", price: 0, chapters: ["Statics", "Dynamics"] } } } } },
                }
            },
            "skills": {
                name: "Skill Development",
                courses: {
                    "placement": { name: "Company Questions & Aptitude", thumb:"https://ali-cdn-wl-assets.classplus.co/production/single/cjzgt/e58a0f65-befa-4ddf-a7ca-6b5063583d9e.png", price: 750, isCertification: false },
                    "aiml": { name: "AI & Machine Learning",thumb:"https://nietm.in/wp-content/uploads/2022/12/AI3.png", price: 500, isCertification: true },
                    "datascience": { name: "Data Science",thumb:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdYmoGba7NbOJCPZuW1nCSREfnpXmm9YWk6A&s", price: 500, isCertification: true },
                    "python": { name: "Python for Beginners",thumb:"https://prod.socialgoodplatform.com/p/ff9e491c-49be-4734-803e-a79e6e83dab1/407c875e-1b8b-11ec-9621-0242ac130003/image.png", price: 0, isCertification: false },
                    "js": { name: "JavaScript Essentials",thumb:"https://i.ytimg.com/vi/o1IaduQICO0/maxresdefault.jpg",price: 0, isCertification: false },
                    "cloud": { name: "Cloud Computing (AWS)",thumb:"https://res.cloudinary.com/www-awdiz-in/image/upload/v1654681726/aws-training-in-mumbai.webp",price: 500, isCertification: true },
                    "webdev": { name: "Full Stack Web Dev",thumb:"https://jaro-website.s3.ap-south-1.amazonaws.com/2024/04/0-cl7fc6pt1MHjIF4K.png",price: 500, isCertification: true },
                }
             }
        },
    };

    function navigateTo(page) {
        sidebarNavItems.forEach(item => item.classList.toggle('active', item.dataset.page === page));
        if (sidebar.classList.contains('open')) sidebar.classList.remove('open');
        
        switch (page) {
            case 'home': renderHomePage(); break;
            case 'certifications': renderCertificationsPage(); break;
            case 'forums': renderForumsPage(); break;
            case 'webinars': renderWebinarsPage(); break;
            case 'success': renderSuccessStoriesPage(); break;
            case 'library': renderLibraryPage(); break;
            case 'blog': renderBlogPage(); break;
            case 'career': renderCareerPage(); break;
            default: renderHomePage();
        }
    }

    function renderHomePage() {
        mainContent.innerHTML = `
            <section class="hero-section">
                <video autoplay loop muted playsinline class="hero-video">
                    <source src="https://cdn.pixabay.com/video/2016/09/21/5364-183788428_tiny.mp4" type="video/mp4">
                </video>
                <div class="hero-content">
                    <h1>Unlock Your Potential. Learn Without Limits.</h1>
                    <p>High-quality education, accessible even on low bandwidth.</p>
                    <a href="#" class="hero-cta" data-category="skills">Explore Skill Courses</a>
                </div>
            </section>
            <section class="home-section"><h2 class="section-title">Live Classes</h2><div class="grid-container">
                <div class="live-class-card"><span class="live-badge">LIVE</span><h3>Advanced DSA</h3><p>Join Prof. Sharma as he covers graph algorithms.</p><button class="action-btn" style="margin-top: 1rem;">Join Now</button></div>
                <div class="live-class-card"><span class="live-badge">LIVE</span><h3>React Hooks Masterclass</h3><p>A deep dive into useEffect and custom hooks.</p><button class="action-btn" style="margin-top: 1rem;">Join Now</button></div>
                <div class="live-class-card"><h3>Intro to AI (Starts in 2 hours)</h3><p>Get started with the fundamentals of AI.</p></div>
            </div></section>
            <section class="home-section"><h2 class="section-title">University Courses</h2><div class="grid-container" id="uni-courses-container"></div></section>
            <section class="home-section"><h2 class="section-title">Skill Development</h2><div class="grid-container" id="skill-courses-container"></div></section>
            <section class="home-section"><h2 class="section-title">Become an Instructor</h2><div class="instructor-card"><h3>Share Your Knowledge</h3><p>We provide the tools for you to create and sell your courses.</p><button class="action-btn">Start Teaching Today</button></div></section>
            <section class="home-section"><h2 class="section-title">Success Stories</h2><div class="grid-container">
                <div class="testimonial-card"><p>"DigiSpark's videos were a game-changer."</p><div class="author-info"><img src="https://i.pravatar.cc/150?img=1" alt="Priya"><div class="author-details"><div class="name">Priya S.</div><div class="course">Mumbai University</div></div></div></div>
                <div class="testimonial-card"><p>"The free Python course helped me land my first internship."</p><div class="author-info"><img src="https://i.pravatar.cc/150?img=2" alt="Rohan"><div class="author-details"><div class="name">Rohan M.</div><div class="course">Software Eng. Intern</div></div></div></div>
            </div></section>
            <section class="home-section">
                <h2 class="section-title">Our Team</h2>
                <div class="team-grid-container">
                     <div class="team-member-card"> <img src="Shivam.jpg" alt="Shivam Chowbey" class="team-member-img"> <h3 class="team-member-name">Shivam Chowbey</h3> <p class="team-member-position">Leader</p> <p class="team-member-role">Business Model</p> </div>
                    <div class="team-member-card"> <img src="Arij.jpg" alt="Arij Kader" class="team-member-img"> <h3 class="team-member-name">Arij Kader</h3> <p class="team-member-position">Team Member</p> <p class="team-member-role">Web Developer</p> </div>
                    <div class="team-member-card"> <img src="Taniya.jpg" alt="Taniya Singh" class="team-member-img"> <h3 class="team-member-name">Taniya Singh</h3> <p class="team-member-position">Team Member</p> <p class="team-member-role">Web Developer</p> </div>
                    <div class="team-member-card"> <img src="Yazdan.jpg" alt="Yazdan Ahmed" class="team-member-img"> <h3 class="team-member-name">Yazdan Ahmed</h3> <p class="team-member-position">Team Member</p> <p class="team-member-role">PPT-pitch</p> </div>
                    <div class="team-member-card"> <img src="Aayush.jpg" alt="Aayush Malviya" class="team-member-img"> <h3 class="team-member-name">Aayush Malviya</h3> <p class="team-member-position">Team Member</p> <p class="team-member-role">Business Model</p> </div>
                    <div class="team-member-card"> <img src="Jyoti.jpg" alt="Jyoti Kumari" class="team-member-img"> <h3 class="team-member-name">Jyoti Kumari</h3> <p class="team-member-position">Team Member</p> <p class="team-member-role">PPT Business Model</p> </div>
                </div>
            </section>
        `;
        populateCourses('university', 'uni-courses-container', 4);
        populateCourses('skills', 'skill-courses-container', 4);
        mainContent.querySelector('.hero-cta').addEventListener('click', e => { e.preventDefault(); renderCourseListPage('skills'); });
        mainContent.querySelectorAll('.grid-item').forEach(item => item.addEventListener('click', () => handleCourseClick(item.dataset)));
    }

    function populateCourses(categoryKey, containerId, limit = -1) {
        const container = document.getElementById(containerId);
        if (!container) return;
        const courses = database.categories[categoryKey].courses;
        let courseKeys = Object.keys(courses);
        if (limit > 0) courseKeys = courseKeys.slice(0, limit);

        container.innerHTML = courseKeys.map(key => {
            const course = courses[key];
            const isUniCourse = categoryKey === 'university';
            const isFree = isUniCourse || course.price === 0;

            const priceText = isFree ? 'Free' : `<i class="fas fa-coins token-icon"></i> ${course.price}`;
            const priceClass = isFree ? 'free' : 'paid';
            
            let buttonText = 'View Course';
            if (isUniCourse) {
                buttonText = course.semesters ? 'View Semesters' : 'View Books';
            }
            
            const featuredClass = course.isFeatured ? 'featured-item' : '';

            return `<div class="grid-item ${featuredClass}" data-category="${categoryKey}" data-course="${key}">
                <img src="${course.thumb || `https://via.placeholder.com/300x160.png/1e1e1e/ffffff?text=${course.name}`}" alt="${course.name}" class="item-thumbnail">
                <div class="item-content">
                    <h3>${course.name}</h3>
                    <div class="item-footer">
                        <span class="price ${priceClass}">${priceText}</span>
                        <button class="action-btn ${isFree ? 'free' : ''}">${buttonText}</button>
                    </div>
                </div>
            </div>`;
        }).join('');
    }

    function handleCourseClick(dataset) {
        const { category, course } = dataset;
        const courseData = database.categories[category].courses[course];

        if (category === 'university') {
            if (courseData.semesters) {
                renderSemesters(courseData);
            } else if (courseData.disciplines) {
                renderBookDisciplines(courseData);
            }
        } else {
            renderCourseListPage(category);
        }
    }

    function renderCourseListPage(categoryKey) {
        const category = database.categories[categoryKey];
        mainContent.innerHTML = `<h1 class="page-title">${category.name}</h1><div class="grid-container" id="full-course-list"></div>`;
        populateCourses(categoryKey, 'full-course-list');
        mainContent.querySelectorAll('.grid-item').forEach(item => item.addEventListener('click', e => alert(`Navigating to ${e.currentTarget.querySelector('h3').textContent}. \n(Demo ends here).`)));
    }

    function renderSemesters(courseData) {
        mainContent.innerHTML = `
            <h1 class="page-title">${courseData.name}</h1>
            <h2 class="section-title">Select Semester</h2>
            <div class="grid-container">
                ${Object.keys(courseData.semesters).map(semKey => `
                    <div class="grid-item" data-semester-key="${semKey}">
                        <div class="item-content" style="text-align: center; justify-content: center;">
                            <h3>${courseData.semesters[semKey].name}</h3>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        mainContent.querySelectorAll('.grid-item[data-semester-key]').forEach(item => {
            item.addEventListener('click', () => {
                const semesterKey = item.dataset.semesterKey;
                renderSubjects(courseData, semesterKey);
            });
        });
    }
    
    function renderBookDisciplines(courseData) {
        mainContent.innerHTML = `
            <h1 class="page-title">${courseData.name}</h1>
            <h2 class="section-title">Select Discipline</h2>
            <div class="grid-container">
                ${Object.keys(courseData.disciplines).map(discKey => `
                    <div class="grid-item" data-discipline-key="${discKey}">
                        <div class="item-content" style="text-align: center; justify-content: center;">
                            <h3>${courseData.disciplines[discKey].name}</h3>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        mainContent.querySelectorAll('.grid-item[data-discipline-key]').forEach(item => {
            item.addEventListener('click', () => {
                const disciplineKey = item.dataset.disciplineKey;
                renderBookList(courseData.disciplines[disciplineKey]);
            });
        });
    }

    function renderBookList(disciplineData) {
        mainContent.innerHTML = `
            <h1 class="page-title">${disciplineData.name}</h1>
            <div class="organizer-container">
                <h2 class="section-title">Free Books</h2>
                <ul class="content-list">
                    ${disciplineData.subjects.map(book => `
                        <li class="content-item">
                            <div class="item-details"><i class="fas fa-book"></i><span>${book}</span></div>
                            <button class="action-btn">Read Now</button>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
        
        mainContent.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', () => alert('This is a demo. The book would open here.'));
        });
    }

    function renderSubjects(courseData, semesterKey) {
        const semester = courseData.semesters[semesterKey];
        mainContent.innerHTML = `
            <h1 class="page-title">${semester.name}</h1>
            <h2 class="section-title">Select Subject</h2>
            <div class="grid-container">
                ${Object.keys(semester.subjects).map(subKey => {
                    const subject = semester.subjects[subKey];
                    return `
                        <div class="grid-item" data-subject-key="${subKey}">
                            ${subject.thumb ? `<img src="${subject.thumb}" alt="${subject.name}" class="item-thumbnail">` : ''}
                            <div class="item-content">
                                <h3>${subject.name}</h3>
                                <div class="item-footer">
                                    <span class="price free">Free</span>
                                    <button class="action-btn">View Content</button>
                                </div>
                            </div>
                        </div>`;
                }).join('')}
            </div>
        `;

        mainContent.querySelectorAll('.grid-item[data-subject-key]').forEach(item => {
            item.addEventListener('click', () => {
                const subjectKey = item.dataset.subjectKey;
                renderPlaylist(semester.subjects[subjectKey]);
            });
        });
    }

    function renderPlaylist(subject) {
        const videoPlayerHTML = subject.videoId ? `
            <div class="video-player-container">
                 <iframe id="youtube-player" src="https://www.youtube.com/embed/${subject.videoId}" title="YouTube video player" frameborder="0" allowfullscreen></iframe>
            </div>` : '';
    
        const playlistHTML = subject.playlist ? `
            <div class="playlist-container">
                <h2 class="section-title">Course Playlist</h2>
                <ul class="playlist">
                    ${subject.playlist.map((video, index) => `
                        <li class="playlist-item ${index === 0 ? 'active' : ''}" data-video-id="${video.id}">
                            <i class="fas fa-play-circle"></i>
                            <span>${video.title}</span>
                        </li>`).join('')}
                </ul>
            </div>` : '';

        const organizerHTML = subject.organizer ? `
            <div class="organizer-container">
                <h2 class="section-title">Organizer</h2>
                <ul class="content-list">
                    ${Array.from({ length: subject.organizer.chapters }, (_, i) => {
                        const isLocked = (i + 1) > 3;
                        return `<li class="content-item ${isLocked ? 'locked' : ''}">
                            <div class="item-details"><i class="fas fa-file-alt"></i><span>Chapter ${i + 1}</span></div>
                            ${isLocked ? `<button class="action-btn unlock-btn" data-cost="${subject.organizer.cost}"><i class="fas fa-coins token-icon"></i> ${subject.organizer.cost}</button>` : `<span class="status-tag">Free Access</span>`}
                        </li>`;
                    }).join('')}
                </ul>
            </div>` : '';

        const mockTestHTML = subject.mockTest ? `
            <div class="mock-test-container">
                <h2 class="section-title">Mock Tests</h2>
                <ul class="content-list">
                     ${Array.from({ length: subject.mockTest.tests }, (_, i) => {
                        const isLocked = (i + 1) > 3;
                        return `<li class="content-item ${isLocked ? 'locked' : ''}">
                            <div class="item-details"><i class="fas fa-tasks"></i><span>Mock Test ${i + 1}</span></div>
                            ${isLocked ? `<button class="action-btn unlock-btn" data-cost="${subject.mockTest.cost}"><i class="fas fa-coins token-icon"></i> ${subject.mockTest.cost}</button>` : `<span class="status-tag">Free Access</span>`}
                        </li>`;
                    }).join('')}
                </ul>
            </div>` : '';

        const aiNotesHTML = subject.notes ? `
            <div class="ai-notes-container">
                 <div class="notes-lock-overlay">
                    <h4>Access AI Generated Summary</h4>
                    <button class="unlock-notes-btn" id="unlock-btn">
                        <i class="fas fa-coins"></i><span>Unlock for 10 Tokens</span>
                    </button>
                </div>
                <div class="ai-notes-content locked">
                    <h3><i class="fas fa-robot"></i> AI Generated Notes</h3>
                    <p>${subject.notes}</p>
                    <p><strong>Disclaimer:</strong> These notes are generated by an AI.</p>
                </div>
            </div>` : '';
    
        mainContent.innerHTML = `
            <h1 class="page-title">${subject.name}</h1>
            ${videoPlayerHTML}
            ${playlistHTML}
            ${organizerHTML}
            ${mockTestHTML}
            ${aiNotesHTML}
        `;
        
        const unlockBtn = document.getElementById('unlock-btn');
        if (unlockBtn) {
            unlockBtn.addEventListener('click', () => {
                alert("10 tokens have been deducted!"); 
                document.querySelector('.notes-lock-overlay').classList.add('hidden');
                document.querySelector('.ai-notes-content').classList.remove('locked');
            });
        }

        mainContent.querySelectorAll('.unlock-btn').forEach(btn => {
            btn.addEventListener('click', e => {
                alert(`Unlocking this content would cost ${e.currentTarget.dataset.cost} tokens.`);
            });
        });
    
        const playlistItems = document.querySelectorAll('.playlist-item');
        const player = document.getElementById('youtube-player');
        
        playlistItems.forEach(item => {
            item.addEventListener('click', () => {
                playlistItems.forEach(pi => pi.classList.remove('active'));
                item.classList.add('active');
                const videoId = item.dataset.videoId;
                if (player) player.src = `https://www.youtube.com/embed/${videoId}`;
            });
        });
    }

    function renderCertificationsPage() { 
        let certCoursesHTML = Object.entries(database.categories.skills.courses)
            .filter(([key, course]) => course.isCertification)
            .map(([key, course]) => `
                <div class="certification-card">
                    <div class="cert-provider">DigiSpark Certified</div>
                    <div class="cert-content">
                        <h3>${course.name}</h3>
                        <p>Master the skills to become a certified professional.</p>
                        <button class="action-btn">View Details (<i class="fas fa-coins token-icon"></i> ${course.price})</button>
                    </div>
                </div>`
            ).join('');
        mainContent.innerHTML = `<h1 class="page-title">DigiSpark Certifications</h1><div class="grid-container">${certCoursesHTML}</div>`; 
    }
    
    function renderForumsPage() { mainContent.innerHTML = `<h1 class="page-title">Discussion Forums</h1> <div class="forum-topic"><div class="forum-topic-icon"><i class="fas fa-code"></i></div><div class="forum-topic-info"><h3>[Python] Doubts on recursion</h3><p>Started by Anjali, 2 hours ago</p></div><div class="forum-topic-meta"><strong>12</strong><p>Replies</p></div></div> <div class="forum-topic"><div class="forum-topic-icon"><i class="fas fa-database"></i></div><div class="forum-topic-info"><h3>Placement Preparation - DSA Sheet</h3><p>Started by Vikram, 1 day ago</p></div><div class="forum-topic-meta"><strong>45</strong><p>Replies</p></div></div> <div class="forum-topic"><div class="forum-topic-icon"><i class="fas fa-cloud"></i></div><div class="forum-topic-info"><h3>Which AWS service is best for hosting a small project?</h3><p>Started by Priya, 5 days ago</p></div><div class="forum-topic-meta"><strong>8</strong><p>Replies</p></div></div> `; }
    function renderWebinarsPage() { mainContent.innerHTML = `<h1 class="page-title">Expert Sessions & Webinars</h1><div class="grid-container"> <div class="webinar-card"><h3>Live Session: Cracking FAANG Interviews</h3><p>with Mr. Rajan Verma, SDE @ Google</p><p style="color: #aaa; margin: 1rem 0;">Upcoming: 25th Sept, 7 PM</p><button class="action-btn">Register Free</button></div> <div class="webinar-card"><h3>AMA on a Career in AI/ML</h3><p>with Dr. S. Chatterjee, AI Researcher</p><p style="color: #aaa; margin: 1rem 0;">Upcoming: 2nd Oct, 6 PM</p><button class="action-btn">Register Free</button></div> <div class="webinar-card"><h3>Past Session: Intro to Blockchain</h3><p>with Ms. Aisha Khan, Web3 Developer</p><p style="color: #aaa; margin: 1rem 0;">Recorded</p><button class="action-btn">Watch Now</button></div> </div>`; }
    function renderSuccessStoriesPage() { mainContent.innerHTML = `<h1 class="page-title">Learner Success Stories</h1><div class="grid-container"> <div class="story-card"><img src="https://i.pravatar.cc/150?img=3" alt="Avatar"><h3>Aman Gupta</h3><p style="color:var(--secondary-color); font-weight:600;">Placed at TCS</p><p style="font-style:italic; color:#aaa;">"The structured university curriculum on DigiSpark helped me stay ahead of my peers."</p></div> <div class="story-card"><img src="https://i.pravatar.cc/150?img=4" alt="Avatar"><h3>Sneha Reddy</h3><p style="color:var(--secondary-color); font-weight:600;">Intern at a Startup</p><p style="font-style:italic; color:#aaa;">"I learned JavaScript from scratch using the free course. The projects were very practical."</p></div> <div class="story-card"><img src="https://i.pravatar.cc/150?img=5" alt="Avatar"><h3>Karan Desai</h3><p style="color:var(--secondary-color); font-weight:600;">Freelance Developer</p><p style="font-style:italic; color:#aaa;">"The Full Stack course gave me the skills to start my own freelance journey."</p></div> </div>`; }
    function renderLibraryPage() { mainContent.innerHTML = `<h1 class="page-title">Resource Library</h1> <div class="resource-item"><div class="resource-icon"><i class="fas fa-file-pdf"></i></div><div class="resource-info"><h3>Data Structures & Algorithms Notes (PDF)</h3><p>A comprehensive guide covering all major topics.</p></div><button class="action-btn">Download</button></div> <div class="resource-item"><div class="resource-icon"><i class="fas fa-video"></i></div><div class="resource-info"><h3>10-Hour Python Masterclass Recording</h3><p>Complete video lecture for beginners.</p></div><button class="action-btn">Watch</button></div> <div class="resource-item"><div class="resource-icon"><i class="fas fa-lightbulb"></i></div><div class="resource-info"><h3>50 Common Interview Questions</h3><p>A curated list of frequently asked technical questions.</p></div><button class="action-btn">Download</button></div> `; }
    function renderBlogPage() { mainContent.innerHTML = `<h1 class="page-title">Blog & Industry Updates</h1> <div class="blog-post-preview"><div class="blog-info"><h3>How Low-Bandwidth Learning is Changing Education in Rural India</h3><p>By Team DigiSpark | Published on 1st Sept 2025</p></div><button class="action-btn">Read More</button></div> <div class="blog-post-preview"><div class="blog-info"><h3>Top 5 In-Demand Tech Skills for 2026</h3><p>By Industry Experts | Published on 28th Aug 2025</p></div><button class="action-btn">Read More</button></div> `; }
    function renderCareerPage() { mainContent.innerHTML = `<h1 class="page-title">Career Guidance</h1><div class="grid-container"> <div class="career-card"><i class="fas fa-file-alt"></i><h3>Resume Builder</h3><p>Create a professional resume that stands out to recruiters.</p><button class="action-btn">Get Started</button></div> <div class="career-card"><i class="fas fa-user-tie"></i><h3>Mock Interviews</h3><p>Practice with our AI-powered interview tool and get instant feedback.</p><button class="action-btn">Start Practice</button></div> <div class="career-card"><i class="fas fa-briefcase"></i><h3>Job Board</h3><p>Find exclusive job and internship openings from our partner companies.</p><button class="action-btn">View Openings</button></div> </div>`; }

    sidebarNavItems.forEach(item => {
        if (item.id !== 'buy-tokens-nav-btn') {
            item.addEventListener('click', e => { e.preventDefault(); navigateTo(item.dataset.page); });
        }
    });
    logo.addEventListener('click', () => navigateTo('home'));
    menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
    const tokenModal = document.getElementById('token-modal');
    const buyTokensNavBtn = document.getElementById('buy-tokens-nav-btn');
    const closeModalBtn = document.querySelector('.close-modal');
    buyTokensNavBtn.addEventListener('click', e => { e.preventDefault(); tokenModal.classList.add('open'); });
    closeModalBtn.addEventListener('click', () => tokenModal.classList.remove('open'));
    tokenModal.addEventListener('click', e => { if (e.target === tokenModal) tokenModal.classList.remove('open'); });
    
    function setupChatbot(containerId) {
        const chatbotContainer = document.getElementById(containerId);
        if(!chatbotContainer) return;
        const chatbotIcon = chatbotContainer.querySelector('.chatbot-icon');
        const chatbotWindow = chatbotContainer.querySelector('.chatbot-window');
        const closeChat = chatbotContainer.querySelector('.close-chat');
        chatbotIcon.addEventListener('click', () => chatbotWindow.classList.toggle('open'));
        if (closeChat) closeChat.addEventListener('click', () => chatbotWindow.classList.remove('open'));
    }

    function setupNotes(containerId) {
        const notesContainer = document.getElementById(containerId);
        if (!notesContainer) return;
        
        const notesIcon = notesContainer.querySelector('.notes-icon');
        const notesWindow = notesContainer.querySelector('.notes-window');
        const closeNotes = notesContainer.querySelector('.close-notes');
        const clearBtn = notesContainer.querySelector('#clear-notes-btn');
        const textarea = notesContainer.querySelector('textarea');
        
        textarea.value = localStorage.getItem('digispark-notes') || '';

        textarea.addEventListener('keyup', () => {
            localStorage.setItem('digispark-notes', textarea.value);
        });
        
        notesIcon.addEventListener('click', () => notesWindow.classList.toggle('open'));
        if (closeNotes) closeNotes.addEventListener('click', () => notesWindow.classList.remove('open'));

        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                if (confirm('Are you sure you want to clear all your notes?')) {
                    textarea.value = '';
                    localStorage.removeItem('digispark-notes');
                }
            });
        }
    }

    setupChatbot('free-chatbot');
    setupChatbot('premium-chatbot');
    setupNotes('notes-container');

    navigateTo('home');
});