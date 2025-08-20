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
        <div>
            <div>
                <h1>Accordion</h1>
            </div>
            <div>
                {
                    data.map((item) => {
                        return (
                            <>
                                <div key={item.id} onClick={() => {
                                    handleAccordion(item.id)
                                }}>
                                    <h3>{item.question}</h3>
                                </div>

                                <div>
                                    {
                                        accordionIdx.includes(item.id) && (
                                            <p>{item.answer}</p>
                                        )
                                    }
                                </div>
                            </>
                        )
                    })
                }
            </div>
        </div>
    );
}

export default Accordion;
