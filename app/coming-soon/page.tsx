"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { getAssetPath } from "@/lib/assets";

const ComingSoon = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Set target date 30 days from now, or set a specific date like "2026-12-31T23:59:59"
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate.getTime() - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-[100vh] overflow-hidden py-[30px] relative z-[1] flex items-center justify-center">
      {/* Background Image using pseudo-element style to match Tailwind arbitrary values cleanly */}
      <div
        className="absolute inset-0 -z-[2] bg-no-repeat bg-cover bg-center"
        style={{ backgroundImage: `url('/img/coming-soon-bg.jpg')` }}
      />

      <div className="mx-[19.71%] xxxl:mx-[14.71%] xxl:mx-[9.71%] xl:mx-[5.71%] md:mx-[12px] relative z-[1]">
        <div className="text-center">
          <h1 className="font-bold text-white text-[clamp(30px,5vw,60px)]">
            We Are Coming Very Soon
          </h1>

          {/* counter */}
          <div className="ed-countdown mt-[20px] mb-[30px] flex gap-[10.5vw] lg:flex-wrap xxs:flex-col justify-center gap-y-[10px] md:w-full *:relative font-normal text-white text-[24px] text-center">
            <div>
              <span className="number font-semibold text-[clamp(60px,8vw,100px)] pr-[70px] days block">
                {String(timeLeft.days).padStart(2, "0")}
              </span>
              <span className="absolute top-[50%] -translate-y-[50%] left-[46%]">
                Days
              </span>
            </div>

            <div>
              <span className="number font-semibold text-[clamp(60px,8vw,100px)] pr-[70px] hours block">
                {String(timeLeft.hours).padStart(2, "0")}
              </span>
              <span className="absolute top-[50%] -translate-y-[50%] left-[46%]">
                Hours
              </span>
            </div>

            <div>
              <span className="number font-semibold text-[clamp(60px,8vw,100px)] pr-[70px] minutes block">
                {String(timeLeft.minutes).padStart(2, "0")}
              </span>
              <span className="absolute top-[50%] -translate-y-[50%] left-[46%]">
                Minutes
              </span>
            </div>

            <div>
              <span className="number font-semibold text-[clamp(60px,8vw,100px)] pr-[70px] seconds block">
                {String(timeLeft.seconds).padStart(2, "0")}
              </span>
              <span className="absolute top-[50%] -translate-y-[50%] left-[46%]">
                Seconds
              </span>
            </div>
          </div>

          <Link
            href="/contact"
            className="ed-btn gap-[10px] !bg-transparent !rounded-[8px] border border-white/50 !capitalize hover:!bg-white hover:!text-edblue transition-colors"
          >
            Get in Touch{" "}
            <span>
              <i className="fa-solid fa-arrow-right-long"></i>
            </span>
          </Link>
        </div>
      </div>

      {/* vector */}
      <div>
        <Image
          src="/img/coming-soon-vector-1.svg"
          alt="vector"
          width={200}
          height={200}
          className="absolute -z-[1] top-0 left-0 w-auto h-auto opacity-50"
        />
        <Image
          src="/img/coming-soon-vector-2.svg"
          alt="vector"
          width={200}
          height={200}
          className="absolute -z-[1] bottom-0 right-0 w-auto h-auto opacity-50"
        />
      </div>
    </section>
  );
};

export default ComingSoon;
