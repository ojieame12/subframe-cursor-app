module.exports = {
  // ...

  theme: {
    extend: {
      colors: {
        brand: {
          50: "rgb(239, 246, 255)",
          100: "rgb(219, 234, 254)",
          200: "rgb(191, 219, 254)",
          300: "rgb(147, 197, 253)",
          400: "rgb(96, 165, 250)",
          500: "rgb(59, 130, 246)",
          600: "rgb(37, 99, 235)",
          700: "rgb(29, 78, 216)",
          800: "rgb(30, 64, 175)",
          900: "rgb(30, 58, 138)",
        },
        neutral: {
          0: "rgb(255, 255, 255)",
          50: "rgb(250, 250, 250)",
          100: "rgb(245, 245, 245)",
          200: "rgb(229, 229, 229)",
          300: "rgb(212, 212, 212)",
          400: "rgb(163, 163, 163)",
          500: "rgb(115, 115, 115)",
          600: "rgb(82, 82, 82)",
          700: "rgb(64, 64, 64)",
          800: "rgb(38, 38, 38)",
          900: "rgb(23, 23, 23)",
          950: "rgb(10, 10, 10)",
        },
        error: {
          50: "rgb(254, 242, 242)",
          100: "rgb(254, 226, 226)",
          200: "rgb(254, 202, 202)",
          300: "rgb(252, 165, 165)",
          400: "rgb(248, 113, 113)",
          500: "rgb(239, 68, 68)",
          600: "rgb(220, 38, 38)",
          700: "rgb(185, 28, 28)",
          800: "rgb(153, 27, 27)",
          900: "rgb(127, 29, 29)",
        },
        warning: {
          50: "rgb(254, 252, 232)",
          100: "rgb(254, 249, 195)",
          200: "rgb(254, 240, 138)",
          300: "rgb(253, 224, 71)",
          400: "rgb(250, 204, 21)",
          500: "rgb(234, 179, 8)",
          600: "rgb(202, 138, 4)",
          700: "rgb(161, 98, 7)",
          800: "rgb(133, 77, 14)",
          900: "rgb(113, 63, 18)",
        },
        success: {
          50: "rgb(240, 253, 244)",
          100: "rgb(220, 252, 231)",
          200: "rgb(187, 247, 208)",
          300: "rgb(134, 239, 172)",
          400: "rgb(74, 222, 128)",
          500: "rgb(34, 197, 94)",
          600: "rgb(22, 163, 74)",
          700: "rgb(21, 128, 61)",
          800: "rgb(22, 101, 52)",
          900: "rgb(20, 83, 45)",
        },
        "custom-palette": {
          100: "rgb(252, 54, 55)",
          200: "rgb(252, 54, 55)",
          300: "rgb(252, 54, 55)",
          400: "rgb(252, 54, 55)",
        },
        "brand-primary": "rgb(252, 54, 55)",
        "default-font": "rgb(23, 23, 23)",
        "subtext-color": "rgb(115, 115, 115)",
        "neutral-border": "rgb(229, 229, 229)",
        white: "rgb(255, 255, 255)",
        "default-background": "rgb(255, 255, 255)",
      },
      fontSize: {
        caption: [
          "12px",
          {
            lineHeight: "15px",
            fontWeight: "400",
            letterSpacing: "0.05em",
          },
        ],
        "caption-bold": [
          "14px",
          {
            lineHeight: "16px",
            fontWeight: "500",
            letterSpacing: "-0.025em",
          },
        ],
        body: [
          "20px",
          {
            lineHeight: "28px",
            fontWeight: "200",
            letterSpacing: "-0.025em",
          },
        ],
        "body-bold": [
          "20px",
          {
            lineHeight: "20px",
            fontWeight: "400",
            letterSpacing: "0em",
          },
        ],
        "heading-3(itlaic)": [
          "48px",
          {
            lineHeight: "48px",
            fontWeight: "200",
            letterSpacing: "-0.05em",
          },
        ],
        "heading-2": [
          "42px",
          {
            lineHeight: "46px",
            fontWeight: "200",
            letterSpacing: "-0.05em",
          },
        ],
        "heading-1": [
          "140px",
          {
            lineHeight: "114px",
            fontWeight: "400",
            letterSpacing: "-0.025em",
          },
        ],
        "monospace-body": [
          "14px",
          {
            lineHeight: "20px",
            fontWeight: "400",
            letterSpacing: "0em",
          },
        ],
        labels: [
          "16px",
          {
            lineHeight: "16px",
            fontWeight: "500",
            letterSpacing: "-0.025em",
          },
        ],
        "logo-robetson": [
          "51px",
          {
            lineHeight: "39px",
            fontWeight: "400",
            letterSpacing: "-0.025em",
          },
        ],
        "logo-jaming": [
          "51px",
          {
            lineHeight: "39px",
            fontWeight: "400",
            letterSpacing: "-0.025em",
          },
        ],
        "logo-masculin": [
          "51px",
          {
            lineHeight: "40px",
            fontWeight: "400",
            letterSpacing: "-0.025em",
          },
        ],
        "logo-blesson": [
          "20px",
          {
            lineHeight: "114px",
            fontWeight: "400",
            letterSpacing: "-0.025em",
          },
        ],
        italic: [
          "42px",
          {
            lineHeight: "48px",
            fontWeight: "100",
            letterSpacing: "-0.025em",
          },
        ],
        "header-mobile": [
          "72px",
          {
            lineHeight: "58px",
            fontWeight: "400",
            letterSpacing: "-0.025em",
          },
        ],
        mobile: [
          "28px",
          {
            lineHeight: "35px",
            fontWeight: "200",
            letterSpacing: "-0.025em",
          },
        ],
        action: [
          "20px",
          {
            lineHeight: "20px",
            fontWeight: "400",
            letterSpacing: "0.025em",
          },
        ],
        "mobile-italic": [
          "32px",
          {
            lineHeight: "32px",
            fontWeight: "100",
            letterSpacing: "-0.025em",
          },
        ],
        "head-mobile": [
          "32px",
          {
            lineHeight: "32px",
            fontWeight: "200",
            letterSpacing: "-0.025em",
          },
        ],
        "body-mobile": [
          "16px",
          {
            lineHeight: "22px",
            fontWeight: "200",
            letterSpacing: "-0.025em",
          },
        ],
        metric: [
          "80px",
          {
            lineHeight: "70px",
            fontWeight: "400",
            letterSpacing: "-0.025em",
          },
        ],
        "work-ex": [
          "48px",
          {
            lineHeight: "54px",
            fontWeight: "400",
            letterSpacing: "-0.025em",
          },
        ],
        "work-ex-2": [
          "28px",
          {
            lineHeight: "32px",
            fontWeight: "400",
            letterSpacing: "-0.025em",
          },
        ],
        "heading-4": [
          "32px",
          {
            lineHeight: "27px",
            fontWeight: "200",
            letterSpacing: "-0.025em",
          },
        ],
      },
      fontFamily: {
        caption: "Geist",
        "caption-bold": "Geist",
        body: "Spec",
        "body-bold": '"TT Gateral"',
        "heading-3(itlaic)": "Spec",
        "heading-2": "Spec",
        "heading-1": '"TT Gateral"',
        "monospace-body": "Geist",
        labels: "Geist",
        "logo-robetson": "Robertson",
        "logo-jaming": "Jaming",
        "logo-masculin": "Masculin",
        "logo-blesson": "Blesson",
        italic: "SpectralJF",
        "header-mobile": '"TT Gateral"',
        mobile: "Spec",
        action: '"TT Gateral"',
        "mobile-italic": "SpectralJF",
        "head-mobile": "Spec",
        "body-mobile": "Spec",
        metric: '"TT Gateral"',
        "work-ex": '"TT Gateral"',
        "work-ex-2": '"TT Gateral"',
        "heading-4": "Spec",
      },
      boxShadow: {
        sm: "0px 4px 16px 10px rgb(247, 247, 247)",
        default: "0px 4px 16px 10px rgb(247, 247, 247)",
        md: "0px 4px 16px -2px rgba(0, 0, 0, 0.08), 0px 2px 4px -1px rgba(0, 0, 0, 0.08)",
        lg: "0px 12px 32px -4px rgba(0, 0, 0, 0.08), 0px 4px 8px -2px rgba(0, 0, 0, 0.08)",
        overlay:
          "0px 12px 32px -4px rgba(0, 0, 0, 0.08), 0px 4px 8px -2px rgba(0, 0, 0, 0.08)",
        floating: "0px 25px 58px -18px rgb(230, 230, 230)",
      },
      borderRadius: {
        sm: "2px",
        md: "4px",
        DEFAULT: "4px",
        lg: "8px",
        full: "9999px",
      },
      container: {
        padding: {
          DEFAULT: "16px",
          sm: "calc((100vw + 16px - 640px) / 2)",
          md: "calc((100vw + 16px - 768px) / 2)",
          lg: "calc((100vw + 16px - 1024px) / 2)",
          xl: "calc((100vw + 16px - 1280px) / 2)",
          "2xl": "calc((100vw + 16px - 1536px) / 2)",
        },
      },
      spacing: {
        112: "28rem",
        144: "36rem",
        192: "48rem",
        256: "64rem",
        320: "80rem",
      },
      screens: {
        mobile: {
          max: "767px",
        },
      },
    },
  },
};
