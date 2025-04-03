module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./src/**/*.css"],
  theme: {
    extend: {
      transitionProperty: {
        all: "all",
      },
      transitionDuration: {
        200: "200ms",
      },
      keyframes: {
        slideIn: {
          "0%": { transform: "scale(0.95)", opacity: 0 },
          "100%": { transform: "scale(1)", opacity: 1 },
        },
      },
      ringWidth: {
        2: "2px",
      },
      animation: {
        pulse: "pulse 1s cubic-bezier(0.4, 0, 0.6, 1)",
      },
      keyframes: {
        pulse: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.5 },
        },
      },
      variants: {
        extend: {
          opacity: ["group-hover"],
          ringWidth: ["focus"],
          ringColor: ["focus"],
        },
      },
    },
  },
  safelist: [
    "border-blue-200",
    "border-purple-200",
    "border-orange-200",
    "border-blue-400",
    "border-purple-400",
    "border-orange-400",
    "from-blue-50",
    "from-purple-50",
    "from-orange-50",
    "text-blue-500",
    "text-purple-500",
    "text-orange-500",
    "bg-green-100",
    "text-green-700",
    "bg-red-100",
    "text-red-700",
    "text-green-500",
    "text-gray-400",
    'bg-blue-500',
    'bg-purple-500',
    'bg-green-500',
  ],
};
