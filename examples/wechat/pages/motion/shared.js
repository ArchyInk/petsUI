"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.components = exports.timing = exports.demo = exports.themes = void 0;
// Generated from design/controls.json.
exports.themes = {
    "honey": {
        "name": "蜜糖杏",
        "primary": "#ffbd55",
        "accent": "#ffe5b2",
        "canvas": "#faf6ee",
        "surface": "#fffefa",
        "ink": "#402c21",
        "subtle": "#806755",
        "ring": "#97500b",
        "soft": "#f6eee2",
        "extra": "#8fcbb1",
        "border": "#e7ded2",
        "onPrimary": "#402c21"
    },
    "mint": {
        "name": "薄荷庭院",
        "primary": "#78d7ae",
        "accent": "#c7f1df",
        "canvas": "#eff8f3",
        "surface": "#fcfffd",
        "ink": "#153d35",
        "subtle": "#496f64",
        "ring": "#146348",
        "soft": "#e2f3eb",
        "extra": "#ffc270",
        "border": "#c7e2d8",
        "onPrimary": "#153d35"
    },
    "peach": {
        "name": "蜜桃汽水",
        "primary": "#ff9c92",
        "accent": "#ffdad1",
        "canvas": "#fff4ef",
        "surface": "#fffdfa",
        "ink": "#50252a",
        "subtle": "#87545a",
        "ring": "#a9374c",
        "soft": "#fceae5",
        "extra": "#d4b5ed",
        "border": "#eed5ce",
        "onPrimary": "#50252a"
    },
    "sea": {
        "name": "海盐蓝",
        "primary": "#89cbf6",
        "accent": "#cfeaff",
        "canvas": "#f0f7fb",
        "surface": "#fcfeff",
        "ink": "#183951",
        "subtle": "#486982",
        "ring": "#125781",
        "soft": "#e6f1f8",
        "extra": "#ffbc93",
        "border": "#cbdfea",
        "onPrimary": "#183951"
    },
    "berry": {
        "name": "暮色莓果",
        "primary": "#d2adff",
        "accent": "#513f69",
        "canvas": "#211d30",
        "surface": "#312b42",
        "ink": "#fbf4ff",
        "subtle": "#c7bad9",
        "ring": "#e0c1ff",
        "soft": "#413752",
        "extra": "#87d5c1",
        "border": "#564a68",
        "onPrimary": "#28193e"
    }
};
exports.demo = {
    "tabs": [
        "早晨",
        "午后",
        "晚上"
    ],
    "options": [
        "基础洗护",
        "修剪",
        "日托"
    ],
    "days": [
        "一",
        "二",
        "三",
        "四",
        "五",
        "六",
        "日"
    ],
    "series": [
        [
            24,
            39,
            46,
            32,
            52,
            35,
            62
        ],
        [
            51,
            44,
            32,
            26,
            42,
            57,
            39
        ],
        [
            35,
            48,
            58,
            41,
            39,
            24,
            52
        ]
    ],
    "initial": {
        "liked": false,
        "done": false,
        "remind": false,
        "tab": 0,
        "quantity": 9,
        "grams": 25,
        "score": 0,
        "choice": 0,
        "expanded": false,
        "code": "",
        "panel": "",
        "status": "idle",
        "nickname": "",
        "error": ""
    },
    "sequence": [
        {
            "status": "loading"
        },
        {
            "status": "success"
        },
        {
            "done": true,
            "remind": true
        },
        {
            "liked": true,
            "choice": 1
        },
        {
            "quantity": 10,
            "tab": 1
        },
        {
            "grams": 65,
            "score": 50
        },
        {
            "quantity": 9,
            "choice": 2
        },
        {
            "tab": 2,
            "score": 100
        },
        {
            "remind": false,
            "done": false
        },
        {
            "liked": false,
            "status": "idle"
        }
    ],
    "start": 340,
    "interval": 720,
    "save": 1100,
    "reset": 2500
};
exports.timing = {
    "ripple": 540,
    "roll": 300,
    "tab": 360,
    "switch": 380,
    "progress": 520,
    "dialog": 250,
    "fold": 290,
    "otp": 45,
    "toast": 1800
};
exports.components = {
    "icon": "PetIcon",
    "input": "FloatingInput",
    "button": "Button",
    "badge": "Badge",
    "card": "Card",
    "empty": "Empty",
    "skeleton": "Skeleton",
    "stepper": "Stepper",
    "switch": "Switch",
    "checkbox": "Checkbox",
    "toggle": "Toggle",
    "tabs": "Tabs",
    "radio-group": "RadioGroup",
    "number": "MotionNumber",
    "progress": "Progress",
    "spinner": "PawSpinner",
    "avatar": "Avatar",
    "slider": "Slider",
    "chart": "ActivityChart",
    "collapsible": "Collapsible",
    "input-otp": "InputOTP",
    "dialog": "Dialog",
    "drawer": "Drawer",
    "toast": "Toast"
};
