import { fontBangla } from '@/app/layout';
import Image from 'next/image';
import React from 'react';

const Banner = () => {
    return (
        <div className='flex justify-between items-center'>
            <div className="flex-1 space-y-6">
                <h2 className={` ${fontBangla.className} text-6xl font-bold leading-20`}>আপনার শিশুকে দিন একটি <span className='text-primary'> সুন্দর ভবিষ্যৎ</span></h2>
                <p>Buy Every toy with Up to 50% Discount</p>
                <button className="btn btn-primary btn-outline">Explore Products</button>
            </div>
            <div className="flex-1">
                <Image src="/assets/hero.png" alt="Banner" width={600} height={500} />
            </div>
        </div>
    );
};

export default Banner;