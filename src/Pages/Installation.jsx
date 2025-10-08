import React, { useEffect, useState } from 'react';

const Installation = () => {

    const [installApp, setInstallApp] = useState([])

    useEffect(()=>{
        const installAppList = JSON.parse(localStorage.getItem('install'))
        if(installAppList) setInstallApp(installAppList)
    }, [])

    return (
        <div>
            <div>
                <h3>Your Installed Apps ({installApp.length})</h3>
            <p>Explore All Trending Apps on the Market developed by us</p>
            </div>

            <div>

            </div>
        </div>
    );
};

export default Installation;