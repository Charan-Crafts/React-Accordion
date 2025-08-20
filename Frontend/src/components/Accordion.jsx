import React, { useEffect, useState } from 'react';
import data from '../Data/data';
const Accordion = () => {
    const [accordionIdx, setAccordionIdx] = useState([])
    const handleAccordion = (id) => {
        setAccordionIdx((prev) => {
            if (prev.includes(id)) {
                return prev.filter((currIdx) => currIdx != id)
            }
            else {
                return [...prev, id]
            }
        })

    }

    useEffect(() => {
        console.log(accordionIdx)
    }, [accordionIdx])
    return (
        <div className="Accordion-container">
            <div>
                <h1 className="Accordion-title">Accordion</h1>
            </div>
            <div>
                {
                    data.map((item) => {
                        return (
                            <React.Fragment key={item.id}>
                                <div className="Accordion-item" onClick={() => {
                                    handleAccordion(item.id)
                                }}>
                                    <h3 className="Accordion-question">{item.question}</h3>
                                </div>

                                <div>
                                    {
                                        accordionIdx.includes(item.id) && (
                                            <p className="Accordion-answer">{item.answer}</p>
                                        )
                                    }
                                </div>
                            </React.Fragment>
                        )
                    })
                }
            </div>
        </div>
    );
}

export default Accordion;
