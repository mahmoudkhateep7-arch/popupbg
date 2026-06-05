"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Xc } from "./LogoC";
import { useState } from "react";
export default function RippleButton() {
  const [showPopup, setShowPopup] = useState(false)

  const handelAction = () => {
    setShowPopup(false)
  }
  const hfnf = (e: React.MouseEvent<HTMLDivElement>) => {
    const isItTtru = e.target == e.currentTarget
    if (isItTtru) {
      setShowPopup(false)
    }
  }


  return (

    <>

      <div className={`h-screen z-0 group  overflow-hidden  w-full relative `}>

        <div className={`h-full text-white flex-col text-center p-4 flex justify-center gap-30 items-center`}>
          <h2 className={`text-5xl capitalize tracking-wide font-bold`}>Welocme to our page</h2>
          <div onClick={() => { setShowPopup(true) }} className={`bg-white text-black px-8 py-3 rounded-full text-3xl tracking-wide cursor-pointer`}>Click here</div>
        </div>

        <Image alt={'bgimage'} className={`-z-1 object-cover`}
          fill src={'https://images.unsplash.com/photo-1560762484-813fc97650a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwcm9maWxlLXBhZ2V8Mjh8fHxlbnwwfHx8fHw%3D'}></Image>
        <div className={`absolute group-hover:opacity-0 inset-0 -z-1 `}></div>


      </div>

      <AnimatePresence>
        {showPopup &&
          <motion.div onClick={hfnf} exit={{ y: '100vh' }} initial={{ y: '-100vh' }} animate={{ y: 0 }} transition={{ duration: .9 }}
            className={`fixed w-full overflow-hidden bg-[#444444a9] inset-0 flex p-4 flex-col justify-center items-center`}>
            <div className={`bg-white p-4 z-0 rounded-3xl overflow-hidden w-full max-w-240 text-black relative h-120`}>

              <Image alt={'bgimage2'} className={`-z-1 object-cover`}
                fill src={'https://images.unsplash.com/uploads/141103282695035fa1380/95cdfeef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwcm9maWxlLXBhZ2V8MXx8fGVufDB8fHx8fA%3D%3D'}></Image>

              <div className={`flex justify-between  items-center`}>
                <h3 className={`text-5xl   capitalize tracking-wide text-fuchsia-400 font-bold p-6`}>20% off offer</h3>
                <Xc onClick={() => { setShowPopup(false) }} className={`bg-black  text-white size-10 fill-white  cursor-pointer duration-300 transition-all hover:scale-110  `}></Xc>
              </div>
              <form className={`absolute -z-1 inset-0 flex flex-col justify-center gap-4 px-10 w-full left-0 right-0`} action={handelAction}>
                <label className={`text-2xl  text-black font-black  cursor-pointer flex w-fit`} htmlFor="emailinput">Enter Email</label>
                <input type="text" id={'emailinput'} placeholder={'your email'}
                  className={`border-0 outline-0 w-full bg-white px-6 py-3 text-2xl`} />
                <button className={` bg-red-400 flex w-full justify-center text-3xl py-2 capitalize tracking-wide font-bold cursor-pointer`}>Join</button>
              </form>
            </div>
          </motion.div >
        }
      </AnimatePresence>

    </>



  )
}
