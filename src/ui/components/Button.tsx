"use client";
/*
 * Documentation:
 * Button — https://app.subframe.com/82786ba045bf/library?component=Button_3b777358-b86b-40af-9327-891efc6826fe
 */

import React from "react";
import * as SubframeCore from "@subframe/core";
import * as SubframeUtils from "../utils";

interface ButtonRootProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  disabled?: boolean;
  variant?:
    | "brand-primary"
    | "brand-secondary"
    | "brand-tertiary"
    | "neutral-primary"
    | "neutral-secondary"
    | "neutral-tertiary"
    | "destructive-primary"
    | "destructive-secondary"
    | "destructive-tertiary"
    | "inverse";
  size?: "large" | "medium" | "small";
  children?: React.ReactNode;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  loading?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

const ButtonRoot = React.forwardRef<HTMLButtonElement, ButtonRootProps>(
  function ButtonRoot(
    {
      disabled = false,
      variant = "brand-primary",
      size = "medium",
      children,
      icon = null,
      iconRight = null,
      loading = false,
      className,
      type = "button",
      ...otherProps
    }: ButtonRootProps,
    ref
  ) {
    return (
      <button
        className={SubframeUtils.twClassNames(
          "group/3b777358 flex cursor-pointer items-center gap-2 border-none bg-transparent",
          className
        )}
        ref={ref}
        type={type}
        disabled={disabled}
        {...otherProps}
      >
        <div
          className={SubframeUtils.twClassNames(
            "flex h-10 items-center justify-center gap-4 rounded-sm bg-default-font px-3 group-hover/3b777358:border group-hover/3b777358:border-solid group-hover/3b777358:border-neutral-border group-hover/3b777358:bg-default-background group-active/3b777358:bg-subtext-color group-disabled/3b777358:bg-neutral-200 group-hover/3b777358:group-disabled/3b777358:bg-neutral-200 group-active/3b777358:group-disabled/3b777358:bg-neutral-200",
            {
              "h-6 w-auto flex-none flex-row flex-nowrap gap-1 px-2 py-0":
                size === "small",
              "h-10 w-auto flex-none px-4 py-0": size === "large",
              "bg-transparent group-hover/3b777358:bg-[#ffffff29] group-active/3b777358:bg-[#ffffff3d]":
                variant === "inverse",
              "bg-transparent group-hover/3b777358:bg-error-50 group-active/3b777358:bg-error-100":
                variant === "destructive-tertiary",
              "bg-error-50 group-hover/3b777358:bg-error-100 group-active/3b777358:bg-error-50":
                variant === "destructive-secondary",
              "bg-error-600 group-hover/3b777358:bg-error-500 group-active/3b777358:bg-error-600":
                variant === "destructive-primary",
              "bg-transparent group-hover/3b777358:bg-neutral-100 group-active/3b777358:bg-neutral-200":
                variant === "neutral-tertiary",
              "border border-solid border-neutral-border bg-default-background group-hover/3b777358:bg-neutral-50 group-active/3b777358:bg-default-background":
                variant === "neutral-secondary",
              "bg-neutral-100 group-hover/3b777358:bg-neutral-200 group-active/3b777358:bg-neutral-100":
                variant === "neutral-primary",
              "bg-transparent group-hover/3b777358:bg-brand-50 group-active/3b777358:bg-brand-100":
                variant === "brand-tertiary",
              "bg-brand-50 group-hover/3b777358:bg-brand-100 group-active/3b777358:bg-brand-50":
                variant === "brand-secondary",
            }
          )}
        >
          {icon ? (
            <SubframeCore.IconWrapper
              className={SubframeUtils.twClassNames(
                "text-body font-body text-white group-disabled/3b777358:text-neutral-400",
                {
                  hidden: loading,
                  "text-body font-body": size === "small",
                  "text-heading-3(itlaic) font-heading-3(itlaic)":
                    size === "large",
                  "text-white": variant === "inverse",
                  "text-error-700":
                    variant === "destructive-tertiary" ||
                    variant === "destructive-secondary",
                  "text-neutral-700":
                    variant === "neutral-tertiary" ||
                    variant === "neutral-secondary" ||
                    variant === "neutral-primary",
                  "text-brand-700":
                    variant === "brand-tertiary" ||
                    variant === "brand-secondary",
                }
              )}
            >
              {icon}
            </SubframeCore.IconWrapper>
          ) : null}
          <div
            className={SubframeUtils.twClassNames(
              "hidden h-4 w-4 flex-none items-center justify-center gap-2",
              { flex: loading, "h-3 w-3 flex-none": size === "small" }
            )}
          >
            <SubframeCore.Loader
              className={SubframeUtils.twClassNames(
                "text-caption font-caption text-white group-disabled/3b777358:text-neutral-400",
                {
                  "inline-block font-['Inter'] text-[12px] font-[400] leading-[20px] tracking-normal":
                    loading,
                  "text-caption font-caption": size === "small",
                  "text-error-700":
                    variant === "destructive-tertiary" ||
                    variant === "destructive-secondary",
                  "text-neutral-700":
                    variant === "neutral-tertiary" ||
                    variant === "neutral-secondary" ||
                    variant === "neutral-primary",
                  "text-brand-700":
                    variant === "brand-tertiary" ||
                    variant === "brand-secondary",
                }
              )}
            />
          </div>
          {children ? (
            <span
              className={SubframeUtils.twClassNames(
                "whitespace-nowrap text-monospace-body font-monospace-body text-white group-hover/3b777358:text-default-font group-disabled/3b777358:text-neutral-400",
                {
                  hidden: loading,
                  "text-monospace-body font-monospace-body":
                    size === "small" || size === "large",
                  "text-white": variant === "inverse",
                  "text-error-700":
                    variant === "destructive-tertiary" ||
                    variant === "destructive-secondary",
                  "text-neutral-700":
                    variant === "neutral-tertiary" ||
                    variant === "neutral-secondary" ||
                    variant === "neutral-primary",
                  "text-brand-700":
                    variant === "brand-tertiary" ||
                    variant === "brand-secondary",
                }
              )}
            >
              {children}
            </span>
          ) : null}
          {iconRight ? (
            <SubframeCore.IconWrapper
              className={SubframeUtils.twClassNames(
                "text-body font-body text-white group-disabled/3b777358:text-neutral-400",
                {
                  "text-body font-body": size === "small",
                  "text-heading-3(itlaic) font-heading-3(itlaic)":
                    size === "large",
                  "text-white": variant === "inverse",
                  "text-error-700":
                    variant === "destructive-tertiary" ||
                    variant === "destructive-secondary",
                  "text-neutral-700":
                    variant === "neutral-tertiary" ||
                    variant === "neutral-secondary" ||
                    variant === "neutral-primary",
                  "text-brand-700":
                    variant === "brand-tertiary" ||
                    variant === "brand-secondary",
                }
              )}
            >
              {iconRight}
            </SubframeCore.IconWrapper>
          ) : null}
        </div>
      </button>
    );
  }
);

export const Button = ButtonRoot;
