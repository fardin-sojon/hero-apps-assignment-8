import React, { useEffect, useState } from 'react';
import downloadImg from '../assets/icon-downloads.png'
import ratingsImg from '../assets/icon-ratings.png'

const Installation = () => {

    const [installApp, setInstallApp] = useState([])

    useEffect(()=>{
        const installAppList = JSON.parse(localStorage.getItem('install'))
        if(installAppList) setInstallApp(installAppList)
    }, [])

    return (
        <div className='bg-gray-100'>
            <div className='container mx-auto px-3'>
            <div className='text-center'>
                <h3 className='text-3xl font-bold pt-8'>Your Installed Apps</h3>
            <p>Explore All Trending Apps on the Market developed by uss</p>
            </div>

            <div className='flex justify-between items-center'>
                <h3>({installApp.length}) Apps Found</h3>
                <details className='btn'></details>
            </div>
            <div className='space-y-3 mt-3'>
                {
                installApp.map(install=> 
                <div className='flex items-center justify-between bg-white space-y-3 p-3 rounded-md'>
                    <div>
                    <div className='flex  gap-3 items-center'>
                        <img className='h-15' src={install.image} alt="" />
                        <div className=''>
                            <h3 className='font-semibold'>{install.title}</h3>
                            <div className='flex items-center gap-3'>
                                <div className='flex items-center gap-1'>
                                    <img className='h-4' src={downloadImg} alt="" />
                                    <span>{install.downloads}M</span>
                                </div>
                                <div className='flex items-center gap-1'>
                                    <img className='h-4' src={ratingsImg} alt="" />
                                    <span>{install.ratingAvg}</span>
                                </div>
                                <div className='flex items-center gap-1'>
                                    <span>{install.size} MB</span>
                                </div>
                                <div></div>
                                <div></div>
                            </div>
                        </div>
                    </div>
                    </div>
                    <div>
                        <h2 className='btn bg-[#00D390] px-4 py-2 rounded-md text-white'>Unstall</h2>
                    </div>
                </div>)
            }
            </div>
        </div>
        </div>
    );
};

export default Installation;