document.addEventListener('DOMContentLoaded', function() {

    const data = {
        marketGrowth: {
            labels: ['2022', '2025', '2030'],
            data: [20, 40, 100], 
        },
        adoptionRates: {
            labels: ['Fortune 500', 'SMBs', 'Global Average'],
            data: [99, 75, 78]
        },
        timeline: {
            now: {
                title: 'Present Day: AI as a Foundational Tool',
                content: `
                    <p class="text-gray-600 mb-4">Currently, AI is a cornerstone of modern marketing. It's used for hyper-personalization, automated media buying, and generating content drafts. Key technologies like Machine Learning, NLP, and Generative AI are already deeply integrated into daily workflows.</p>
                    <ul class="list-disc list-inside space-y-2 text-gray-700">
                        <li><strong>Core Applications:</strong> Audience segmentation, predictive analytics, and real-time campaign optimization.</li>
                        <li><strong>Economic Impact:</strong> Companies see ~37% lower customer acquisition costs and ~25% higher conversion rates.</li>
                        <li><strong>Key Tech:</strong> Widespread use of Generative AI (e.g., ChatGPT) and predictive models.</li>
                    </ul>`
            },
            '5yr': {
                title: '5-Year Projection: The Rise of Autonomous Systems',
                content: `
                    <p class="text-gray-600 mb-4">By 2030, AI automation will be standard practice. The industry will shift from simply using AI tools to directing autonomous "agentic" AI systems that manage entire campaign workflows. Personalization will evolve into predictive anticipation of customer needs.</p>
                    <ul class="list-disc list-inside space-y-2 text-gray-700">
                        <li><strong>Market Evolution:</strong> Agentic AI will handle execution, allowing humans to focus on high-level strategy.</li>
                        <li><strong>Role Shifts:</strong> Emergence of roles like "Prompt Strategist" and "AI Brand Voice Manager."</li>
                        <li><strong>Ethics & Regulation:</strong> Increased focus on data privacy (GDPR, CCPA) and bias prevention becomes a brand imperative.</li>
                    </ul>`
            },
            '10yr': {
                title: '10-Year Vision: AI as a Creative Partner',
                content: `
                    <p class="text-gray-600 mb-4">By 2035, AI will be a seamless extension of human creativity and intelligence. Search will be hyper-personalized and anticipatory. Marketers will function as "data architects," guiding AI to achieve strategic goals and unlocking unprecedented levels of efficiency and insight.</p>
                    <ul class="list-disc list-inside space-y-2 text-gray-700">
                        <li><strong>Industry Shifts:</strong> AI augments, not replaces, human creativity, handling generation while humans provide vision and storytelling.</li>
                        <li><strong>Workforce Dynamics:</strong> Significant automation of routine tasks, demanding continuous upskilling in strategic, creative, and ethical reasoning.</li>
                        <li><strong>Advanced Tech:</strong> Pervasive multimodal AI, and potential integration of quantum computing for data processing.</li>
                    </ul>`
            }
        },
        roles: [
            { id: 'content', name: 'Content Creators', icon: '✍️', summary: 'From writers to prompt engineers and AI collaborators.' },
            { id: 'designers', name: 'Designers', icon: '🎨', summary: 'Shifting from manual creation to AI-assisted creative direction.' },
            { id: 'analysts', name: 'Data Analysts', icon: '📊', summary: 'Evolving from data reporting to strategic forecasting and insight detection.' },
            { id: 'media', name: 'Media Buyers', icon: '🛒', summary: 'Automation of bidding and optimization, focusing on high-level strategy.' },
            { id: 'directors', name: 'Creative Directors', icon: '🎬', summary: 'Orchestrating human-AI teams and guiding creative output at scale.' },
            { id: 'sales', name: 'Sales Teams', icon: '🤝', summary: 'AI assistants automate admin, freeing reps to focus on relationships.' }
        ],
        roleDetails: {
            content: {
                title: 'Content Creators & Copywriters',
                transformation: 'AI automates drafting, SEO, and repurposing. The human role shifts to prompt engineering, strategic editing, and ensuring brand voice and originality. Value moves from creation to curation and strategy.',
                automationRisk: 'Medium to High for routine tasks (drafts, summaries). Low for strategy and final quality control.',
                newResponsibilities: 'Crafting sophisticated AI prompts, training AI on brand voice, validating AI-generated content for accuracy and tone.',
                upskilling: ['Prompt Engineering', 'AI Ethics & Bias Prevention', 'Data-Literate Storytelling', 'Strategic Content Planning']
            },
            designers: {
                title: 'Graphic, UI/UX, & Brand Designers',
                transformation: 'Repetitive tasks like resizing and basic layout generation are automated. Designers become "AI supervisors," guiding AI for specific visual styles and focusing on human-centered design principles that AI cannot replicate.',
                automationRisk: 'High for production tasks. Low for conceptual design, user empathy, and strategic branding.',
                newResponsibilities: 'AI art direction, managing hybrid human-AI creative teams, developing multi-platform visual strategies with AI tools.',
                upskilling: ['AI-Assisted Creative Direction', 'Multimodal AI Tool Proficiency', 'Human-Computer Interaction Principles', 'Ethical Visual Communication']
            },
            analysts: {
                title: 'Data & Marketing Analysts',
                transformation: 'Manual data collection and basic reporting are automated. Analysts evolve into "strategic advisors" who use AI to uncover deep insights, run predictive models, and recommend proactive business strategies.',
                automationRisk: 'Very High for data pulling and cleaning. Low for interpretation, strategic recommendation, and complex problem-solving.',
                newResponsibilities: 'Building and interpreting predictive models, identifying hidden patterns in vast datasets, translating data insights into actionable business plans.',
                upskilling: ['Predictive Analytics', 'Machine Learning Concepts', 'Data Visualization & Storytelling', 'Business Acumen']
            },
            media: {
                title: 'Media Buyers & Programmatic Specialists',
                transformation: 'AI automates nearly all real-time bidding, budget allocation, and performance optimization. The human role shifts to high-level strategy, audience discovery, creative testing strategy, and incrementality measurement.',
                automationRisk: 'Extremely High for manual bidding and campaign setup. Low for cross-channel strategy and partner negotiations.',
                newResponsibilities: 'Overseeing autonomous AI bidding agents, designing complex creative testing frameworks, analyzing full-funnel attribution models.',
                upskilling: ['AI Campaign Strategy', 'Cross-Platform Automation', 'Data Privacy Compliance', 'Econometrics & Measurement']
            },
            directors: {
                title: 'Creative Directors & Strategists',
                transformation: 'The role evolves from managing people to orchestrating human-AI systems. Prompt architecture becomes a new form of creative direction, guiding AI to produce strategically aligned creative at an unprecedented scale.',
                automationRisk: 'Low. AI is a tool to execute vision, not create it.',
                newResponsibilities: 'Leading hybrid creative teams, ensuring brand consistency across AI-generated content, demonstrating creative ROI through AI analytics.',
                upskilling: ['Strategic Prompt Architecture', 'AI Ethics in Creativity', 'Managing AI-Powered Workflows', 'Multimodal Creative Strategy']
            },
            sales: {
                title: 'Sales Departments',
                transformation: 'AI sales assistants automate administrative tasks like scheduling, data entry, and lead qualification. This frees up sales professionals to focus on high-value activities: building relationships, strategic negotiation, and closing complex deals.',
                automationRisk: 'High for administrative and lead scoring tasks. Low for relationship-building and strategic sales.',
                newResponsibilities: 'Leveraging AI insights for personalized outreach, using AI-powered CRM for better forecasting, collaborating with marketing on AI-driven lead funnels.',
                upskilling: ['AI-Powered CRM Management', 'Data-Driven Sales Strategy', 'Personalization at Scale', 'Social Selling with AI Tools']
            }
        },
        regions: {
            'na': {
                name: 'North America',
                content: `
                    <h4 class="text-xl font-bold mb-3">Leader in Adoption & Innovation</h4>
                    <p class="text-gray-600 mb-4">Leads in both the scale and scope of AI implementations, with 40% of organizations using GenAI. The market is driven by a strong tech ecosystem and significant private investment.</p>
                    <ul class="list-disc list-inside space-y-2 text-gray-700">
                        <li><strong>Adoption Rate:</strong> Highest globally.</li>
                        <li><strong>Regulatory Focus:</strong> Less centralized than the EU, with a focus on market-driven standards and sector-specific rules.</li>
                        <li><strong>Key Trend:</strong> Rapid development and deployment of agentic AI and advanced personalization engines.</li>
                    </ul>`
            },
            'eu': {
                name: 'Europe',
                content: `
                    <h4 class="text-xl font-bold mb-3">Pioneer in Regulation</h4>
                    <p class="text-gray-600 mb-4">Adoption is slightly slower but is shaped by the comprehensive EU AI Act, which prioritizes ethics, transparency, and consumer protection. This framework is setting a global standard.</p>
                    <ul class="list-disc list-inside space-y-2 text-gray-700">
                        <li><strong>Adoption Rate:</strong> Growing, with 30% of organizations using GenAI.</li>
                        <li><strong>Regulatory Focus:</strong> The EU AI Act enforces risk-based rules, data governance, and transparency, with extraterritorial reach.</li>
                        <li><strong>Key Trend:</strong> Development of "Trustworthy AI" as a competitive differentiator.</li>
                    </ul>`
            },
            'apac': {
                name: 'Asia-Pacific',
                content: `
                    <h4 class="text-xl font-bold mb-3">Fastest Growing Market</h4>
                    <p class="text-gray-600 mb-4">APAC is experiencing the most rapid growth in AI adoption, fueled by national AI strategies in countries like China, India, and South Korea. The regulatory landscape is diverse.</p>
                    <ul class="list-disc list-inside space-y-2 text-gray-700">
                        <li><strong>Adoption Rate:</strong> Rapidly increasing.</li>
                        <li><strong>Regulatory Focus:</strong> Varies widely. China has strict oversight (algorithmic disclosure), while Singapore and Japan have more liberal rules on AI training data.</li>
                        <li><strong>Key Trend:</strong> Mobile-first AI applications and a focus on e-commerce and social commerce integration.</li>
                    </ul>`
            },
            'mena': {
                name: 'Middle East & Africa',
                content: `
                    <h4 class="text-xl font-bold mb-3">Emerging & Ambitious</h4>
                    <p class="text-gray-600 mb-4">AI integration is accelerating, driven by government initiatives to diversify economies (e.g., Saudi Arabia's Vision 2030). SMEs are leading adoption in the region.</p>
                    <ul class="list-disc list-inside space-y-2 text-gray-700">
                        <li><strong>Adoption Rate:</strong> Growing, led by SMEs.</li>
                        <li><strong>Regulatory Focus:</strong> Developing, with an emphasis on building digital readiness and navigating cultural nuances.</li>
                        <li><strong>Key Trend:</strong> Investment in smart city infrastructure and AI-powered public services, which will spill over into marketing.</li>
                    </ul>`
            }
        }
    };

    const initCharts = () => {
        const marketCtx = document.getElementById('marketGrowthChart').getContext('2d');
        new Chart(marketCtx, {
            type: 'line',
            data: {
                labels: data.marketGrowth.labels,
                datasets: [{
                    label: 'Market Size ($B)',
                    data: data.marketGrowth.data,
                    borderColor: '#D97706',
                    backgroundColor: '#FEF3C7',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: { y: { beginAtZero: true } },
                plugins: { legend: { display: false } }
            }
        });

        const adoptionCtx = document.getElementById('adoptionRateChart').getContext('2d');
        new Chart(adoptionCtx, {
            type: 'doughnut',
            data: {
                labels: data.adoptionRates.labels,
                datasets: [{
                    label: 'Adoption Rate (%)',
                    data: data.adoptionRates.data,
                    backgroundColor: ['#FBBF24', '#F59E0B', '#D97706'],
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    };

    const setupTimeline = () => {
        const timelineContent = document.getElementById('timeline-content');
        const tabButtons = document.querySelectorAll('.tab-button');

        const updateTimelineContent = (tabId) => {
            const tabData = data.timeline[tabId];
            timelineContent.innerHTML = `
                <h3 class="text-2xl font-bold text-gray-800 mb-4">${tabData.title}</h3>
                ${tabData.content}
            `;
            tabButtons.forEach(button => {
                button.classList.toggle('active', button.dataset.tab === tabId);
            });
        };

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                updateTimelineContent(button.dataset.tab);
            });
        });

        updateTimelineContent('now');
    };

    const setupRoles = () => {
        const rolesContainer = document.querySelector('#impact .grid');
        const detailsContainer = document.getElementById('role-details-container');
        
        rolesContainer.innerHTML = data.roles.map(role => `
            <div class="role-card bg-white p-6 rounded-lg shadow-md cursor-pointer" data-role-id="${role.id}">
                <div class="flex items-center space-x-4">
                    <div class="text-4xl">${role.icon}</div>
                    <div>
                        <h4 class="font-semibold text-lg">${role.name}</h4>
                        <p class="text-sm text-gray-500">${role.summary}</p>
                    </div>
                </div>
            </div>
        `).join('');

        const roleCards = document.querySelectorAll('.role-card');
        
        const updateRoleDetails = (roleId) => {
            const roleData = data.roleDetails[roleId];
            if (!roleData) return;
            
            detailsContainer.innerHTML = `
                <div class="bg-white rounded-lg shadow-xl p-6 sm:p-8 animate-fade-in">
                    <h3 class="text-2xl font-bold text-gray-800 mb-4">${roleData.title}</h3>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <h5 class="font-semibold mb-2 text-amber-700">Expected Transformation</h5>
                            <p class="text-gray-600">${roleData.transformation}</p>
                            <h5 class="font-semibold mt-4 mb-2 text-amber-700">Automation Risk</h5>
                            <p class="text-gray-600">${roleData.automationRisk}</p>
                        </div>
                        <div>
                            <h5 class="font-semibold mb-2 text-amber-700">New Responsibilities</h5>
                            <p class="text-gray-600">${roleData.newResponsibilities}</p>
                            <h5 class="font-semibold mt-4 mb-2 text-amber-700">Essential Upskilling Areas</h5>
                            <ul class="list-disc list-inside text-gray-600 space-y-1">
                                ${roleData.upskilling.map(skill => `<li>${skill}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                </div>
            `;
            detailsContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        };

        roleCards.forEach(card => {
            card.addEventListener('click', () => {
                const roleId = card.dataset.roleId;
                updateRoleDetails(roleId);
            });
        });
    };

    const setupRegions = () => {
        const selectorContainer = document.getElementById('region-selector');
        const contentContainer = document.getElementById('region-content');

        selectorContainer.innerHTML = Object.keys(data.regions).map(key => `
            <div class="region-item border-l-4 border-transparent p-4 cursor-pointer hover:bg-amber-50 transition" data-region-id="${key}">
                <h4 class="font-semibold">${data.regions[key].name}</h4>
            </div>
        `).join('');

        const regionItems = document.querySelectorAll('.region-item');

        const updateRegionContent = (regionId) => {
            const regionData = data.regions[regionId];
            contentContainer.innerHTML = regionData.content;
            regionItems.forEach(item => {
                item.classList.toggle('active', item.dataset.regionId === regionId);
            });
        };

        regionItems.forEach(item => {
            item.addEventListener('click', () => {
                updateRegionContent(item.dataset.regionId);
            });
        });

        updateRegionContent('na');
    };
    
    const setupMobileMenu = () => {
        const menuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    };

    const setupSmoothScrolling = () => {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
                if (window.innerWidth < 768) {
                     document.getElementById('mobile-menu').classList.add('hidden');
                }
            });
        });
    };
    
    const setActiveNav = () => {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (pageYOffset >= sectionTop - 80) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').includes(current)) {
                    link.classList.add('active');
                }
            });
        });
    };

    initCharts();
    setupTimeline();
    setupRoles();
    setupRegions();
    setupMobileMenu();
    setupSmoothScrolling();
    setActiveNav();

});
