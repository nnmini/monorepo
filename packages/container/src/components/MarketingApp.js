import { mount } from 'marketing/MarketingApp' // Fixed typo in import path
import React, { useRef, useEffect } from 'react';

export default () => {
    const ref = useRef(null);

    useEffect(() => {
        if (ref.current) {
            mount(ref.current); // Ensure `mount` is only called if `ref.current` exists
        }
    }, []); // Added dependency array to avoid repeated calls

    return <div ref={ref}></div>;
};