module.exports = [
"[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react/jsx-dev-runtime", () => require("react/jsx-dev-runtime"));

module.exports = mod;
}),
"[project]/pages/signup.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Signup
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$head$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/head.js [ssr] (ecmascript)");
;
;
;
function Signup() {
    const formRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const [formHeight, setFormHeight] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (formRef.current) {
            setFormHeight(formRef.current.offsetHeight);
        }
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$head$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("style", {
                    children: `
          @media (max-width: 700px) {
            .signup-root {
              flex-direction: column !important;
              height: auto !important;
              position: relative !important;
              background: none !important;
            }
            .signup-bg {
              display: block !important;
              position: absolute !important;
              top: 0; left: 0; width: 100vw; height: 100vh;
              z-index: 1;
              object-fit: cover;
              border-radius: 0 !important;
            }
            .signup-form {
              position: relative !important;
              z-index: 2 !important;
              width: 95vw !important;
              min-width: 0 !important;
              padding: 24px 8vw !important;
              box-shadow: none !important;
              background: rgba(255,255,255,0.95) !important;
              border-radius: 16px !important;
              margin: 0 auto !important;
            }
            .signup-image {
              display: none !important;
            }
          }
          @media (min-width: 701px) {
            .signup-bg {
              display: none !important;
            }
            .signup-image {
              display: flex !important;
            }
          }
        `
                }, void 0, false, {
                    fileName: "[project]/pages/signup.js",
                    lineNumber: 17,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/pages/signup.js",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "signup-root",
                style: {
                    display: 'flex',
                    minHeight: '100vh',
                    background: '#fff',
                    boxSizing: 'border-box',
                    margin: 0,
                    padding: 0,
                    position: 'relative',
                    flexDirection: 'row'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
                        src: "/anchor-university.jpg",
                        alt: "Anchor University",
                        className: "signup-bg",
                        style: {
                            display: 'none'
                        }
                    }, void 0, false, {
                        fileName: "[project]/pages/signup.js",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        style: {
                            flex: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-end',
                            minWidth: 0,
                            position: 'relative'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            ref: formRef,
                            id: "signup-form",
                            className: "signup-form",
                            style: {
                                width: 520,
                                background: 'linear-gradient(135deg, #f5f7fa 0%, #e3e8ee 100%)',
                                borderRadius: 18,
                                padding: '48px 40px',
                                boxShadow: '0 6px 32px rgba(25, 118, 210, 0.10)',
                                border: 'none',
                                boxSizing: 'border-box',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'flex-start',
                                gap: 18,
                                position: 'relative'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                                    style: {
                                        fontWeight: 700,
                                        fontSize: 30,
                                        marginBottom: 10
                                    },
                                    children: [
                                        "Hello There!!! ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                            role: "img",
                                            "aria-label": "wave",
                                            children: "👋"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 76,
                                            columnNumber: 90
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/pages/signup.js",
                                    lineNumber: 76,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    style: {
                                        color: '#444',
                                        marginBottom: 22,
                                        fontSize: 16
                                    },
                                    children: [
                                        "Today is a new day. It's your day. You shape it.",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 77,
                                            columnNumber: 120
                                        }, this),
                                        "Sign up to start managing your assets."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/pages/signup.js",
                                    lineNumber: 77,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                    style: {
                                        width: '100%',
                                        marginBottom: 16,
                                        background: '#ffffffff',
                                        border: '1px solid #e3e8ee',
                                        padding: '10px 0',
                                        borderRadius: 8,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: 500,
                                        fontSize: 16,
                                        boxShadow: '0 2px 8px rgba(60, 64, 67, 0.08)',
                                        color: '#444',
                                        cursor: 'pointer',
                                        transition: 'box-shadow 0.2s, border 0.2s',
                                        gap: 10
                                    },
                                    onMouseOver: (e)=>{
                                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(60, 64, 67, 0.13)';
                                        e.currentTarget.style.border = '1.5px solid #d3d3d3';
                                    },
                                    onMouseOut: (e)=>{
                                        e.currentTarget.style.boxShadow = '0 2px 8px rgba(60, 64, 67, 0.08)';
                                        e.currentTarget.style.border = '1px solid #e3e8ee';
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
                                            src: "/g-logo.png",
                                            alt: "Google",
                                            style: {
                                                width: 22,
                                                height: 22,
                                                marginRight: 10,
                                                background: 'none',
                                                verticalAlign: 'middle',
                                                display: 'inline-block'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 106,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                            style: {
                                                fontWeight: 500,
                                                fontSize: 16,
                                                color: '#444',
                                                letterSpacing: 0.1
                                            },
                                            children: "Sign in with Google"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 107,
                                            columnNumber: 13
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/pages/signup.js",
                                    lineNumber: 78,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    style: {
                                        display: 'flex',
                                        alignItems: 'center',
                                        margin: '18px 0'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            style: {
                                                flex: 1,
                                                height: 1,
                                                background: '#eee'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 110,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                            style: {
                                                margin: '0 12px',
                                                color: '#888',
                                                fontSize: 14
                                            },
                                            children: "Or"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 111,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            style: {
                                                flex: 1,
                                                height: 1,
                                                background: '#eee'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 112,
                                            columnNumber: 13
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/pages/signup.js",
                                    lineNumber: 109,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("form", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                            style: {
                                                fontWeight: 600,
                                                marginBottom: 6,
                                                display: 'block',
                                                fontSize: 16,
                                                color: '#1976d2'
                                            },
                                            children: "Email"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 115,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                            type: "email",
                                            placeholder: "bursary.staff@aul.edu.ng",
                                            style: {
                                                width: '100%',
                                                marginBottom: 16,
                                                padding: '12px 14px',
                                                borderRadius: 8,
                                                border: '1.5px solid #d3d3d3',
                                                fontSize: 16,
                                                background: '#f7f9fa',
                                                boxShadow: '0 1px 4px rgba(25, 118, 210, 0.04)',
                                                outline: 'none',
                                                transition: 'border 0.2s'
                                            },
                                            onFocus: (e)=>e.currentTarget.style.border = '1.5px solid #1976d2',
                                            onBlur: (e)=>e.currentTarget.style.border = '1.5px solid #d3d3d3'
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 116,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                            style: {
                                                fontWeight: 600,
                                                marginBottom: 6,
                                                display: 'block',
                                                fontSize: 16,
                                                color: '#1976d2'
                                            },
                                            children: "Password"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 131,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                            type: "password",
                                            placeholder: "At least 8 characters",
                                            style: {
                                                width: '100%',
                                                marginBottom: 16,
                                                padding: '12px 14px',
                                                borderRadius: 8,
                                                border: '1.5px solid #d3d3d3',
                                                fontSize: 16,
                                                background: '#f7f9fa',
                                                boxShadow: '0 1px 4px rgba(25, 118, 210, 0.04)',
                                                outline: 'none',
                                                transition: 'border 0.2s'
                                            },
                                            onFocus: (e)=>e.currentTarget.style.border = '1.5px solid #1976d2',
                                            onBlur: (e)=>e.currentTarget.style.border = '1.5px solid #d3d3d3'
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 132,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                            style: {
                                                fontWeight: 600,
                                                marginBottom: 6,
                                                display: 'block',
                                                fontSize: 16,
                                                color: '#1976d2'
                                            },
                                            children: "Username"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 147,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            placeholder: "Bursary_admin",
                                            style: {
                                                width: '100%',
                                                marginBottom: 24,
                                                padding: '12px 14px',
                                                borderRadius: 8,
                                                border: '1.5px solid #d3d3d3',
                                                fontSize: 16,
                                                background: '#f7f9fa',
                                                boxShadow: '0 1px 4px rgba(25, 118, 210, 0.04)',
                                                outline: 'none',
                                                transition: 'border 0.2s'
                                            },
                                            onFocus: (e)=>e.currentTarget.style.border = '1.5px solid #1976d2',
                                            onBlur: (e)=>e.currentTarget.style.border = '1.5px solid #d3d3d3'
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 148,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                            type: "submit",
                                            style: {
                                                width: '100%',
                                                background: 'linear-gradient(90deg, #1976d2 0%, #1a2c38 100%)',
                                                color: '#fff',
                                                padding: '14px 0',
                                                borderRadius: 8,
                                                border: 'none',
                                                fontWeight: 700,
                                                fontSize: 18,
                                                marginTop: 8,
                                                cursor: 'pointer',
                                                boxShadow: '0 2px 8px rgba(25, 118, 210, 0.10)',
                                                transition: 'background 0.2s'
                                            },
                                            onMouseOver: (e)=>e.currentTarget.style.background = 'linear-gradient(90deg, #1565c0 0%, #29465b 100%)',
                                            onMouseOut: (e)=>e.currentTarget.style.background = 'linear-gradient(90deg, #1976d2 0%, #1a2c38 100%)',
                                            children: "Sign up"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 163,
                                            columnNumber: 13
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/pages/signup.js",
                                    lineNumber: 114,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    style: {
                                        marginTop: 16,
                                        textAlign: 'center',
                                        fontSize: 15
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                            style: {
                                                color: '#444',
                                                fontWeight: 500
                                            },
                                            children: "Already have an account?"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 186,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("a", {
                                            href: "/signin",
                                            style: {
                                                marginLeft: 8,
                                                color: '#fff',
                                                background: '#1976d2',
                                                padding: '6px 18px',
                                                borderRadius: 6,
                                                fontWeight: 600,
                                                textDecoration: 'none',
                                                boxShadow: '0 1px 4px rgba(25, 118, 210, 0.08)',
                                                transition: 'background 0.2s, color 0.2s',
                                                cursor: 'pointer',
                                                fontSize: 15,
                                                display: 'inline-block'
                                            },
                                            onMouseOver: (e)=>{
                                                e.currentTarget.style.background = '#0d47a1';
                                                e.currentTarget.style.color = '#fff';
                                            },
                                            onMouseOut: (e)=>{
                                                e.currentTarget.style.background = '#1976d2';
                                                e.currentTarget.style.color = '#fff';
                                            },
                                            children: "Sign in here"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 189,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            style: {
                                                marginTop: 6,
                                                color: '#888',
                                                fontSize: 13
                                            },
                                            children: "If you already have an account, just click the button above to sign in and get started!"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 216,
                                            columnNumber: 13
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/pages/signup.js",
                                    lineNumber: 185,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    style: {
                                        width: '100%',
                                        textAlign: 'center',
                                        color: '#888',
                                        fontSize: 13,
                                        marginTop: 28
                                    },
                                    children: "© 2025 ALL RIGHTS RESERVED"
                                }, void 0, false, {
                                    fileName: "[project]/pages/signup.js",
                                    lineNumber: 220,
                                    columnNumber: 11
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/pages/signup.js",
                            lineNumber: 62,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/pages/signup.js",
                        lineNumber: 61,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "signup-image",
                        style: {
                            flex: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-start',
                            minWidth: 0,
                            background: '#fff',
                            height: '100%',
                            boxSizing: 'border-box'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            style: {
                                width: 520,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: 12,
                                overflow: 'hidden',
                                boxShadow: '0 2px 16px rgba(0,0,0,0.09)',
                                marginLeft: '10px',
                                height: formHeight ? formHeight : 'auto'
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
                                src: "/anchor-university.jpg",
                                alt: "Anchor University",
                                style: {
                                    width: '100%',
                                    height: formHeight ? formHeight : 'auto',
                                    objectFit: 'cover',
                                    borderRadius: 12
                                }
                            }, void 0, false, {
                                fileName: "[project]/pages/signup.js",
                                lineNumber: 227,
                                columnNumber: 11
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/pages/signup.js",
                            lineNumber: 226,
                            columnNumber: 9
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/pages/signup.js",
                        lineNumber: 225,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/pages/signup.js",
                lineNumber: 58,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__4800c0cd._.js.map