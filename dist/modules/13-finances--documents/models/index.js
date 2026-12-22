"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
/* tslint:disable */
/* eslint-disable */
__exportStar(require("./GetCategories"), exports);
__exportStar(require("./GetCategoriesData"), exports);
__exportStar(require("./GetCategoriesDataCategoriesInner"), exports);
__exportStar(require("./GetDoc"), exports);
__exportStar(require("./GetDocData"), exports);
__exportStar(require("./GetDocs"), exports);
__exportStar(require("./GetDocsData"), exports);
__exportStar(require("./GetList"), exports);
__exportStar(require("./GetListData"), exports);
__exportStar(require("./GetListDataDocumentsInner"), exports);
__exportStar(require("./RequestDownload"), exports);
__exportStar(require("./RequestDownloadParamsInner"), exports);
__exportStar(require("./Resp402"), exports);
__exportStar(require("./Responses400Download"), exports);
__exportStar(require("./Responses400List"), exports);
__exportStar(require("./WbErrorResponse"), exports);
