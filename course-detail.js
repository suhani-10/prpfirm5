const courses = {
    'offline': {
        tag: 'OFFLINE MENTORSHIP',
        title: 'Advance Profit Mentorship (Offline)',
        subtitle: 'Master the Art of Trading in Financial Markets with Advance Profit Mentorship',
        description: 'Join us at our Offline Classes and learn from the best in the industry. Our comprehensive offline mentorship program provides hands-on training, live trading sessions, and direct interaction with expert mentors. Experience real-time market analysis and develop practical trading skills in a professional environment.',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
        duration: '3 Months',
        level: 'Beginner to Advanced',
        format: 'In-Person Classes',
        features: [
            {
                title: 'Live Trading Sessions',
                description: 'Participate in real-time trading with expert guidance'
            },
            {
                title: 'Technical Analysis Mastery',
                description: 'Learn advanced chart patterns and indicators'
            },
            {
                title: 'Risk Management',
                description: 'Develop robust risk management strategies'
            }
        ],
        highlights: [
            { icon: '📊', title: 'Live Market Analysis', description: 'Real-time trading insights' },
            { icon: '👥', title: 'Small Batch Size', description: 'Personalized attention' },
            { icon: '🎯', title: 'Practical Training', description: 'Hands-on experience' },
            { icon: '📈', title: 'Trading Floor Access', description: 'Professional environment' }
        ]
    },
    'online': {
        tag: 'ONLINE MENTORSHIP',
        title: 'Advance Profit Mentorship (Online)',
        subtitle: 'Learn the mastery of trading in Financial Markets from the comfort of your home',
        description: 'Join us in our live online classes and transform your trading journey. Our online mentorship program offers flexible learning with live interactive sessions, recorded content for revision, and continuous support from expert mentors. Perfect for those who want quality education without geographical constraints.',
        image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop',
        duration: '3 Months',
        level: 'All Levels',
        format: 'Live Online Sessions',
        features: [
            {
                title: 'Live Interactive Classes',
                description: 'Real-time learning with expert mentors'
            },
            {
                title: 'Recorded Sessions',
                description: 'Access to all class recordings for revision'
            },
            {
                title: 'Community Support',
                description: 'Join a community of like-minded traders'
            }
        ],
        highlights: [
            { icon: '💻', title: 'Learn from Home', description: 'Flexible schedule' },
            { icon: '🎥', title: 'Recorded Content', description: 'Lifetime access' },
            { icon: '💬', title: 'Live Q&A Sessions', description: 'Direct mentor interaction' },
            { icon: '📱', title: 'Mobile Friendly', description: 'Learn on any device' }
        ]
    },
    'pro-offline': {
        tag: 'PRO MENTORSHIP',
        title: 'Pro Professional OFFLINE MENTORSHIP (1:1)',
        subtitle: 'Ultimate Guide to Unlock your Trading Potential with personalized guidance',
        description: 'Get personalized attention and guidance with our Pro Professional Offline Mentorship (1:1). This exclusive program offers one-on-one sessions with expert mentors, customized trading strategies tailored to your goals, and intensive hands-on training. Perfect for serious traders who want dedicated mentorship.',
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop',
        duration: 'Flexible',
        level: 'Intermediate to Advanced',
        format: '1-on-1 In-Person',
        features: [
            {
                title: 'Personalized Strategy',
                description: 'Custom trading plan designed for your goals'
            },
            {
                title: 'Dedicated Mentor',
                description: 'One-on-one guidance from expert traders'
            },
            {
                title: 'Intensive Training',
                description: 'Focused learning with immediate feedback'
            }
        ],
        highlights: [
            { icon: '🎯', title: 'Custom Curriculum', description: 'Tailored to your needs' },
            { icon: '👤', title: 'Personal Mentor', description: 'Dedicated expert' },
            { icon: '⚡', title: 'Fast Track Learning', description: 'Accelerated progress' },
            { icon: '🏆', title: 'Priority Support', description: '24/7 mentor access' }
        ]
    },
    'personal-online': {
        tag: 'PERSONAL GUIDE',
        title: 'Personal Profit Guide ONLINE MENTORSHIP (1:1)',
        subtitle: 'Personalized mentoring program designed to help you achieve your trading goals',
        description: 'The Personal Profit Guide Online Mentorship (1:1) is a personalized mentoring program designed to help you achieve your trading goals with expert one-on-one guidance. Enjoy flexible scheduling, customized learning pace, and direct access to experienced mentors who will guide you every step of the way.',
        image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=600&h=400&fit=crop',
        duration: 'Flexible',
        level: 'All Levels',
        format: '1-on-1 Online',
        features: [
            {
                title: 'Flexible Scheduling',
                description: 'Learn at your own pace and convenience'
            },
            {
                title: 'Personal Attention',
                description: 'Dedicated mentor focused on your success'
            },
            {
                title: 'Custom Learning Path',
                description: 'Curriculum adapted to your skill level'
            }
        ],
        highlights: [
            { icon: '🕐', title: 'Flexible Timing', description: 'Schedule as per convenience' },
            { icon: '🎓', title: 'Personalized Learning', description: 'Your pace, your way' },
            { icon: '📞', title: 'Direct Access', description: 'Mentor on call' },
            { icon: '📊', title: 'Progress Tracking', description: 'Monitor your growth' }
        ]
    },
    'prerecorded': {
        tag: 'SELF-PACED LEARNING',
        title: 'PRE-RECORDED MENTORSHIP',
        subtitle: '40+ Hours of Pre-Recorded course content to master trading at your own pace',
        description: '40+ Hours of Pre-Recorded course content to help you master trading at your own pace. Learn at your own convenience with comprehensive video lessons, downloadable resources, and lifetime access to all content. Perfect for self-motivated learners who prefer flexible learning schedules.',
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop',
        duration: '40+ Hours',
        level: 'Beginner to Intermediate',
        format: 'Pre-Recorded Videos',
        features: [
            {
                title: 'Comprehensive Content',
                description: '40+ hours of detailed video lessons'
            },
            {
                title: 'Learn at Your Pace',
                description: 'No time constraints, study when convenient'
            },
            {
                title: 'Lifetime Access',
                description: 'Unlimited access to all course materials'
            }
        ],
        highlights: [
            { icon: '🎬', title: '40+ Hours Content', description: 'Comprehensive curriculum' },
            { icon: '♾️', title: 'Lifetime Access', description: 'Learn forever' },
            { icon: '📥', title: 'Downloadable', description: 'Resources included' },
            { icon: '🔄', title: 'Self-Paced', description: 'Your schedule' }
        ]
    },
    'trading-floor': {
        tag: 'TRADING FLOOR',
        title: 'Trading Floor Registration',
        subtitle: 'Experience a real trading environment with our Trading Floor Registration',
        description: 'Experience a real trading environment with our Trading Floor Registration. Trade alongside professionals and grow in a professional trading atmosphere with direct mentor guidance and daily market discussions. Immerse yourself in a collaborative environment where you can learn from experienced traders and develop your skills in real market conditions.',
        image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop',
        duration: 'Monthly Subscription',
        level: 'All Levels',
        format: 'Trading Floor Access',
        features: [
            {
                title: 'Professional Environment',
                description: 'Trade in a real trading floor setup'
            },
            {
                title: 'Daily Market Analysis',
                description: 'Morning and evening market discussions'
            },
            {
                title: 'Peer Learning',
                description: 'Learn from fellow traders and mentors'
            }
        ],
        highlights: [
            { icon: '🏢', title: 'Trading Floor', description: 'Professional setup' },
            { icon: '👥', title: 'Community Trading', description: 'Learn together' },
            { icon: '📊', title: 'Daily Analysis', description: 'Market insights' },
            { icon: '🎯', title: 'Mentor Guidance', description: 'Expert support' }
        ]
    }
};

function loadCourseData() {
    const urlParams = new URLSearchParams(window.location.search);
    const courseType = urlParams.get('course') || 'offline';
    const course = courses[courseType] || courses['offline'];

    document.getElementById('courseTag').textContent = course.tag;
    document.getElementById('courseTitle').textContent = course.title;
    document.getElementById('courseSubtitle').textContent = course.subtitle;
    document.getElementById('courseDescription').textContent = course.description;
    document.getElementById('courseImage').querySelector('img').src = course.image;
    document.getElementById('courseDuration').textContent = course.duration;
    document.getElementById('courseLevel').textContent = course.level;
    document.getElementById('courseFormat').textContent = course.format;

    const featuresList = document.getElementById('featuresList');
    featuresList.innerHTML = course.features.map(feature => `
        <div class="feature-item-detail">
            <div class="feature-icon-detail">✓</div>
            <div>
                <h4>${feature.title}</h4>
                <p>${feature.description}</p>
            </div>
        </div>
    `).join('');

    const highlightsGrid = document.getElementById('highlightsGrid');
    highlightsGrid.innerHTML = course.highlights.map(highlight => `
        <div class="highlight-card">
            <div class="highlight-icon">${highlight.icon}</div>
            <h4>${highlight.title}</h4>
            <p>${highlight.description}</p>
        </div>
    `).join('');
}

document.getElementById('getStartedBtn').addEventListener('click', (e) => {
    e.preventDefault();
    const urlParams = new URLSearchParams(window.location.search);
    const courseType = urlParams.get('course') || 'offline';
    window.location.href = `payment.html?course=${courseType}`;
});

loadCourseData();
