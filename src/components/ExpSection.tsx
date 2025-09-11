// Explore Section - Assimilates HTML5
import React from 'react';

const ExploreSection: React.FC = () => {
    return (
        <section className="explore">
            <h2>Explore Our Coffee</h2>
            <p>Discover the rich flavors and aromas of our coffee selection of the week.</p>
            <div className="explore-items">
                <div className="item">
                    <img src="/assets/coffee1.svg" alt="Coffee 1" />
                    <h3>Coffee Mocha</h3>
                    <a href="menu">View More</a>
                </div>
                <div className="item">
                    <img src="/assets/coffee2.svg" alt="Coffee 2" />
                    <h3>Expresso Americano</h3>
                    <a href="menu">View More</a>
                </div>
                <div className="item">
                    <img src="/assets/coffee3.svg" alt="Coffee 3" />
                    <h3>Cappuccino</h3>
                    <a href="menu">View More</a>
                </div>
            </div>
        </section>
    );
}

export default ExploreSection;
