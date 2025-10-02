"use client";
/*
 * Documentation:
 * My Achievement and work exp — https://app.subframe.com/82786ba045bf/library?component=My+Achievement+and+work+exp_73d464b4-4c85-4977-a373-89427223e65f
 */

import React from "react";
import * as SubframeUtils from "../utils";

interface MyAchievementAndWorkExpRootProps
  extends React.HTMLAttributes<HTMLDivElement> {
  sectionTitle?: React.ReactNode;
  workExperienceTitle?: React.ReactNode;
  achievementCards?: React.ReactNode;
  timeline?: React.ReactNode;
  className?: string;
}

const MyAchievementAndWorkExpRoot = React.forwardRef<
  HTMLDivElement,
  MyAchievementAndWorkExpRootProps
>(function MyAchievementAndWorkExpRoot(
  {
    sectionTitle,
    workExperienceTitle,
    achievementCards,
    timeline,
    className,
    ...otherProps
  }: MyAchievementAndWorkExpRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "flex w-full flex-col items-center justify-center gap-4 px-4 pt-20 pb-2.5 z-10",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      <div className="flex w-full max-w-[1024px] grow shrink-0 basis-0 flex-col items-start justify-center gap-4">
        <div className="flex flex-col items-start justify-center gap-4 pr-4">
          {sectionTitle ? (
            <span className="text-caption font-caption text-subtext-color tracking-[0.2em]">
              {sectionTitle}
            </span>
          ) : null}
        </div>
        <div className="flex w-full grow shrink-0 basis-0 items-center justify-center gap-4">
          {achievementCards ? (
            <div className="flex grow shrink-0 basis-0 items-center justify-center gap-4 self-stretch">
              {achievementCards}
            </div>
          ) : null}
          <div className="flex grow shrink-0 basis-0 flex-col items-center justify-center gap-4 self-stretch">
            <div className="flex w-full grow shrink-0 basis-0 items-center justify-center gap-4" />
          </div>
        </div>
      </div>
      <div className="flex w-full max-w-[1024px] flex-col items-start justify-center gap-4 pt-12">
        <div className="flex w-full flex-col items-start justify-center gap-4 pl-3 pr-4">
          {workExperienceTitle ? (
            <span className="text-caption font-caption text-subtext-color tracking-[0.2em]">
              {workExperienceTitle}
            </span>
          ) : null}
        </div>
        {timeline ? (
          <div className="flex w-full flex-col items-start justify-center gap-4">
            {timeline}
          </div>
        ) : null}
      </div>
    </div>
  );
});

export const MyAchievementAndWorkExp = MyAchievementAndWorkExpRoot;
