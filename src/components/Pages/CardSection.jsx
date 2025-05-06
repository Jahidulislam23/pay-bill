import React, { useEffect } from 'react';

const CardSection = () => {
    useEffect(() => {
            window.scrollTo(0, 0);
          }, []);
    return (
        <div className="hero bg-base-200">
        <div className="hero-content flex-col lg:flex-row gap-20">
            <img
            src="https://i.ibb.co.com/BKLGDkJY/2103-i039-010-retirement-preparation-plan-isometric.jpg"
            className="max-w-sm rounded-lg shadow-2xl"
            />
            <div>
            <h3 className="text-xl pt-5 text-amber-500">Frequently Ask Questions</h3>
            <h1 className="text-5xl font-bold pt-2 pb-3">Let’s Answer Some Of Your <br /> Questions Or Frequently <br />Asked Questions
            </h1>
            <div className="collapse collapse-arrow bg-base-100 border border-base-300">
            <input type="radio" name="my-accordion-2" defaultChecked />
            <div className="collapse-title font-semibold">What Is A Multi-Currency Account And How Does It Work?</div>
            <div className="collapse-content text-sm">A multi-currency account is a type of bank account that allows individuals or businesses to hold, send, and receive multiple currencies in a single account. Instead of opening separate accounts for USD, EUR, GBP, etc., you can manage all those currencies under one account.</div>
            </div>
            <div className="collapse collapse-arrow bg-base-100 border border-base-300">
            <input type="radio" name="my-accordion-2" />
            <div className="collapse-title font-semibold">What are the key functions of a commercial bank?</div>
            <div className="collapse-content text-sm">Accepting deposits, providing loans, credit creation, payment services, investment management, and financial advisory.</div>
            </div>
            <div className="collapse collapse-arrow bg-base-100 border border-base-300">
            <input type="radio" name="my-accordion-2" />
            <div className="collapse-title font-semibold">What is the role of a bank manager?</div>
            <div className="collapse-content text-sm">Overseeing daily operations, managing staff, ensuring customer service, achieving financial targets, and complying with regulatory policies.</div>
            </div>
            <div className="collapse collapse-arrow bg-base-100 border border-base-300">
            <input type="radio" name="my-accordion-2" />
            <div className="collapse-title font-semibold">What are the types of loans banks offer?</div>
            <div className="collapse-content text-sm">Personal loans, home loans, auto loans, education loans, business loans, and agricultural loans.</div>
            </div>
            </div>
        </div>
        </div>
    );
};

export default CardSection;