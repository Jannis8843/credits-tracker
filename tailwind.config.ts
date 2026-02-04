import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
  	container: {
  		center: true,
  		padding: '2rem',
  		screens: {
  			'2xl': '1400px'
  		}
  	},
  	extend: {
  		colors: {
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			success: {
  				DEFAULT: 'hsl(var(--success))',
  				foreground: 'hsl(var(--success-foreground))'
  			},
  			warning: {
  				DEFAULT: 'hsl(var(--warning))',
  				foreground: 'hsl(var(--warning-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			sidebar: {
  				DEFAULT: 'hsl(var(--sidebar-background))',
  				foreground: 'hsl(var(--sidebar-foreground))',
  				primary: 'hsl(var(--sidebar-primary))',
  				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
  				accent: 'hsl(var(--sidebar-accent))',
  				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
  				border: 'hsl(var(--sidebar-border))',
  				ring: 'hsl(var(--sidebar-ring))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
		keyframes: {
			'accordion-down': {
				from: {
					height: '0'
				},
				to: {
					height: 'var(--radix-accordion-content-height)'
				}
			},
			'accordion-up': {
				from: {
					height: 'var(--radix-accordion-content-height)'
				},
				to: {
					height: '0'
				}
			},
			'fade-in': {
				from: {
					opacity: '0',
					transform: 'translateY(10px)'
				},
				to: {
					opacity: '1',
					transform: 'translateY(0)'
				}
			},
			'slide-up': {
				from: {
					opacity: '0',
					transform: 'translateY(20px)'
				},
				to: {
					opacity: '1',
					transform: 'translateY(0)'
				}
			},
			'scale-in': {
				from: {
					opacity: '0',
					transform: 'scale(0.95)'
				},
				to: {
					opacity: '1',
					transform: 'scale(1)'
				}
			},
			'float': {
				'0%, 100%': {
					transform: 'translateY(0px)'
				},
				'50%': {
					transform: 'translateY(-8px)'
				}
			},
			'glow-pulse': {
				'0%, 100%': {
					opacity: '0.6',
					transform: 'scale(1)'
				},
				'50%': {
					opacity: '1',
					transform: 'scale(1.05)'
				}
			},
			'shimmer': {
				'0%': {
					backgroundPosition: '-200% 0'
				},
				'100%': {
					backgroundPosition: '200% 0'
				}
			},
			'bounce-soft': {
				'0%, 100%': {
					transform: 'translateY(0)',
					animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)'
				},
				'50%': {
					transform: 'translateY(-5%)',
					animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)'
				}
			},
			'liquid-glass-in': {
				'0%': {
					opacity: '0',
					transform: 'scale(0.85) translateY(-8px)',
					filter: 'blur(8px)'
				},
				'40%': {
					opacity: '0.8',
					transform: 'scale(1.02) translateY(2px)',
					filter: 'blur(2px)'
				},
				'70%': {
					opacity: '0.95',
					transform: 'scale(0.99) translateY(-1px)',
					filter: 'blur(0px)'
				},
				'100%': {
					opacity: '1',
					transform: 'scale(1) translateY(0)',
					filter: 'blur(0px)'
				}
			},
			'liquid-glass-out': {
				'0%': {
					opacity: '1',
					transform: 'scale(1) translateY(0)',
					filter: 'blur(0px)'
				},
				'100%': {
					opacity: '0',
					transform: 'scale(0.9) translateY(-6px)',
					filter: 'blur(6px)'
				}
			},
			'liquid-item-in': {
				'0%': {
					opacity: '0',
					transform: 'translateX(-10px) scale(0.95)'
				},
				'100%': {
					opacity: '1',
					transform: 'translateX(0) scale(1)'
				}
			},
			'dialog-spring-in': {
				'0%': {
					opacity: '0',
					transform: 'scale(0.75) translateY(30px)',
					filter: 'blur(10px)'
				},
				'50%': {
					opacity: '0.9',
					transform: 'scale(1.03) translateY(-5px)',
					filter: 'blur(0px)'
				},
				'75%': {
					transform: 'scale(0.98) translateY(2px)'
				},
				'100%': {
					opacity: '1',
					transform: 'scale(1) translateY(0)',
					filter: 'blur(0px)'
				}
			},
			'dialog-spring-out': {
				'0%': {
					opacity: '1',
					transform: 'scale(1) translateY(0)',
					filter: 'blur(0px)'
				},
				'100%': {
					opacity: '0',
					transform: 'scale(0.85) translateY(20px)',
					filter: 'blur(8px)'
				}
			},
			'backdrop-blur-in': {
				'0%': {
					opacity: '0',
					backdropFilter: 'blur(0px)'
				},
				'100%': {
					opacity: '1',
					backdropFilter: 'blur(12px)'
				}
			}
		},
		animation: {
			'accordion-down': 'accordion-down 0.2s ease-out',
			'accordion-up': 'accordion-up 0.2s ease-out',
			'fade-in': 'fade-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
			'slide-up': 'slide-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
			'scale-in': 'scale-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
			'float': 'float 4s ease-in-out infinite',
			'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
			'shimmer': 'shimmer 2s linear infinite',
			'bounce-soft': 'bounce-soft 2s infinite',
			'liquid-glass-in': 'liquid-glass-in 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
			'liquid-glass-out': 'liquid-glass-out 0.25s cubic-bezier(0.4, 0, 0.2, 1) forwards',
			'liquid-item-in': 'liquid-item-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
			'dialog-spring-in': 'dialog-spring-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
			'dialog-spring-out': 'dialog-spring-out 0.25s cubic-bezier(0.4, 0, 0.2, 1) forwards',
			'backdrop-blur-in': 'backdrop-blur-in 0.4s ease-out forwards'
		},
		boxShadow: {
			'2xs': 'var(--shadow-2xs)',
			xs: 'var(--shadow-xs)',
			sm: 'var(--shadow-sm)',
			md: 'var(--shadow-md)',
			lg: 'var(--shadow-lg)',
			xl: 'var(--shadow-xl)',
			'2xl': 'var(--shadow-2xl)',
			'glow': 'var(--shadow-glow)',
			'inner-glow': 'var(--shadow-inner-glow)'
		},
  		fontFamily: {
  			sans: [
  				'Lato',
  				'ui-sans-serif',
  				'system-ui',
  				'sans-serif',
  				'Apple Color Emoji',
  				'Segoe UI Emoji',
  				'Segoe UI Symbol',
  				'Noto Color Emoji'
  			],
  			serif: [
  				'EB Garamond',
  				'ui-serif',
  				'Georgia',
  				'Cambria',
  				'Times New Roman',
  				'Times',
  				'serif'
  			],
  			mono: [
  				'Fira Code',
  				'ui-monospace',
  				'SFMono-Regular',
  				'Menlo',
  				'Monaco',
  				'Consolas',
  				'Liberation Mono',
  				'Courier New',
  				'monospace'
  			]
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
