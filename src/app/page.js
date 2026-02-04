'use client';
import Image from 'next/image';
import { useState } from 'react';

export default function Home() {

  const [showSuprise, setShowSuprise] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });

  const onclickYes = () => {
    setShowSuprise(true);
  };

  const handleNoHover = () => {
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 200 - 100;
    setNoButtonPos({ x: randomX, y: randomY });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-base-300 font-sans">
      <div className="card bg-base-100 shadow-xl p-6 max-w-xl rounded-2xl my-6">
        <div className='card-title flex flex-col justify-center'>
          <h1 className="text-5xl font-bold">Happy Valentine's Day!</h1>
          <p className='text-justify text-xs'>Don't try to say no, well try to point the cursor to the "No" button!</p>
        </div>
        <div className="card-body mt-4">
          <div className="flex flex-col gap-6">
            <div>
              <Image src="/sunflower.gif" width={300} height={300} alt="Rhysabel" className="rounded-full mx-auto" />
            </div>
            <div>
              {showSuprise ? (
                <p className="text-center text-4xl">
                  I knew you would say yes! Happy Valentine's Day, My Asagra! 💛💙🌻
                  </p> ) : (
                <p className="text-center text-4xl">
                  Rhysabela my love, will you be my Valentine? 💛💙🌻
                </p>
              )}
            </div>
            <div className='flex flex-row justify-evenly gap-6 mt-5 relative'>
              <button className='btn btn-success btn-lg btn-wide' onClick={onclickYes}>
                Yes
              </button>
              <button 
                className='btn btn-active btn-lg' 
                onMouseEnter={handleNoHover}
                style={{
                  transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                  transition: 'transform 0.1s ease-out'
                }}
              >
                No
              </button>
            </div>
            <div className={`mt-6 text-center ${showSuprise ? 'block' : 'hidden'}`}>
              <Image src="/hehenyha.gif" width={300} height={300} alt="Rhysabel" className="rounded-full mx-auto" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
