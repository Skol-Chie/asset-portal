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
                    lineNumber: 18,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/pages/signup.js",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "signup-root",
                style: {
                    display: 'flex',
                    height: '100vh',
                    background: '#fff',
                    boxSizing: 'border-box',
                    margin: 0,
                    padding: 0,
                    position: 'relative'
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
                        lineNumber: 61,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        style: {
                            flex: 1,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-end',
                            minWidth: 0
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            ref: formRef,
                            id: "signup-form",
                            className: "signup-form",
                            style: {
                                width: 520,
                                background: '#fff',
                                borderRadius: 10,
                                padding: '40px 32px',
                                boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
                                border: 'none',
                                boxSizing: 'border-box',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between'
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
                                            lineNumber: 65,
                                            columnNumber: 90
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/pages/signup.js",
                                    lineNumber: 65,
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
                                            lineNumber: 66,
                                            columnNumber: 120
                                        }, this),
                                        "Sign up to start managing your assets."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/pages/signup.js",
                                    lineNumber: 66,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                    style: {
                                        width: '100%',
                                        marginBottom: 16,
                                        background: '#f5f7fa',
                                        border: 'none',
                                        padding: 12,
                                        borderRadius: 6,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: 500,
                                        fontSize: 16,
                                        boxShadow: '0 1px 2px rgba(0,0,0,0.03)',
                                        color: '#222',
                                        cursor: 'pointer',
                                        transition: 'background 0.2s'
                                    },
                                    onMouseOver: (e)=>e.currentTarget.style.background = '#e0e7ef',
                                    onMouseOut: (e)=>e.currentTarget.style.background = '#f5f7fa',
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
                                            src: "https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg",
                                            alt: "Google",
                                            style: {
                                                width: 20,
                                                marginRight: 8,
                                                verticalAlign: 'middle'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 88,
                                            columnNumber: 13
                                        }, this),
                                        "Sign in with Google"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/pages/signup.js",
                                    lineNumber: 67,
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
                                            lineNumber: 92,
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
                                            lineNumber: 93,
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
                                            lineNumber: 94,
                                            columnNumber: 13
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/pages/signup.js",
                                    lineNumber: 91,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("form", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                            style: {
                                                fontWeight: 500,
                                                marginBottom: 4,
                                                display: 'block',
                                                fontSize: 15
                                            },
                                            children: "Email"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 97,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                            type: "email",
                                            placeholder: "bursary.staff@aul.edu.ng",
                                            style: {
                                                width: '100%',
                                                marginBottom: 12,
                                                padding: 10,
                                                borderRadius: 6,
                                                border: '1px solid #d3d3d3',
                                                fontSize: 15,
                                                background: '#f7f9fa'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 98,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                            style: {
                                                fontWeight: 500,
                                                marginBottom: 4,
                                                display: 'block',
                                                fontSize: 15
                                            },
                                            children: "Password"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 99,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                            type: "password",
                                            placeholder: "At least 8 characters",
                                            style: {
                                                width: '100%',
                                                marginBottom: 12,
                                                padding: 10,
                                                borderRadius: 6,
                                                border: '1px solid #d3d3d3',
                                                fontSize: 15,
                                                background: '#f7f9fa'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 100,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                            style: {
                                                fontWeight: 500,
                                                marginBottom: 4,
                                                display: 'block',
                                                fontSize: 15
                                            },
                                            children: "Username"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 101,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            placeholder: "Bursary_admin",
                                            style: {
                                                width: '100%',
                                                marginBottom: 24,
                                                padding: 10,
                                                borderRadius: 6,
                                                border: '1px solid #d3d3d3',
                                                fontSize: 15,
                                                background: '#f7f9fa'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 102,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                            type: "submit",
                                            style: {
                                                width: '100%',
                                                background: '#1a2c38',
                                                color: '#fff',
                                                padding: 12,
                                                borderRadius: 6,
                                                border: 'none',
                                                fontWeight: 600,
                                                fontSize: 17,
                                                marginTop: 8,
                                                cursor: 'pointer',
                                                transition: 'background 0.2s'
                                            },
                                            onMouseOver: (e)=>e.currentTarget.style.background = '#29465b',
                                            onMouseOut: (e)=>e.currentTarget.style.background = '#1a2c38',
                                            children: "Sign up"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 103,
                                            columnNumber: 13
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/pages/signup.js",
                                    lineNumber: 96,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    style: {
                                        marginTop: 16,
                                        textAlign: 'center',
                                        fontSize: 15
                                    },
                                    children: [
                                        "Already have an account?",
                                        ' ',
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("a", {
                                            href: "/signin",
                                            style: {
                                                color: '#1976d2',
                                                textDecoration: 'underline',
                                                fontWeight: 500,
                                                transition: 'color 0.2s',
                                                cursor: 'pointer'
                                            },
                                            onMouseOver: (e)=>e.currentTarget.style.color = '#0d47a1',
                                            onMouseOut: (e)=>e.currentTarget.style.color = '#1976d2',
                                            children: "Sign in"
                                        }, void 0, false, {
                                            fileName: "[project]/pages/signup.js",
                                            lineNumber: 126,
                                            columnNumber: 13
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/pages/signup.js",
                                    lineNumber: 124,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    style: {
                                        marginTop: 'auto',
                                        fontSize: 12,
                                        textAlign: 'center',
                                        color: '#888',
                                        width: '100%'
                                    },
                                    children: "© 2025 ALL RIGHTS RESERVED"
                                }, void 0, false, {
                                    fileName: "[project]/pages/signup.js",
                                    lineNumber: 141,
                                    columnNumber: 11
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/pages/signup.js",
                            lineNumber: 63,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/pages/signup.js",
                        lineNumber: 62,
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
                                lineNumber: 148,
                                columnNumber: 11
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/pages/signup.js",
                            lineNumber: 147,
                            columnNumber: 9
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/pages/signup.js",
                        lineNumber: 146,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/pages/signup.js",
                lineNumber: 59,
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