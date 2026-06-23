document.addEventListener('DOMContentLoaded', () => {
    // Chart.js Configuration
    const ctx = document.getElementById('violationChart').getContext('2d');
    
    // Gradient for the chart
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(239, 68, 68, 0.5)');   // Danger color with opacity
    gradient.addColorStop(1, 'rgba(239, 68, 68, 0.0)');

    const chartData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
            label: 'Total Violations Detected',
            data: [2100, 2350, 2050, 1900, 2500, 3100, 2800],
            borderColor: '#ef4444',
            backgroundColor: gradient,
            borderWidth: 2,
            pointBackgroundColor: '#161e32',
            pointBorderColor: '#ef4444',
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6,
            fill: true,
            tension: 0.4
        }]
    };

    const config = {
        type: 'line',
        data: chartData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(11, 15, 25, 0.9)',
                    titleColor: '#f8fafc',
                    bodyColor: '#94a3b8',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: false
                }
            },
            scales: {
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)',
                        drawBorder: false,
                    },
                    ticks: {
                        color: '#94a3b8',
                        font: { family: "'Inter', sans-serif" }
                    }
                },
                x: {
                    grid: {
                        display: false,
                        drawBorder: false,
                    },
                    ticks: {
                        color: '#94a3b8',
                        font: { family: "'Inter', sans-serif" }
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index',
            },
        }
    };

    new Chart(ctx, config);

    // Simulate real-time updates for bounding boxes
    setInterval(() => {
        const boxes = document.querySelectorAll('.bounding-box');
        boxes.forEach(box => {
            const currentTop = parseFloat(box.style.top);
            const currentLeft = parseFloat(box.style.left);
            
            // Minor jitter to simulate live tracking
            const newTop = currentTop + (Math.random() - 0.5) * 2;
            const newLeft = currentLeft + (Math.random() - 0.5) * 2;
            
            // Keep within bounds
            box.style.top = Math.max(10, Math.min(80, newTop)) + '%';
            box.style.left = Math.max(10, Math.min(80, newLeft)) + '%';
        });
    }, 500);
});
