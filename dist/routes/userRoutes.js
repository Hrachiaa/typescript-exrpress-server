"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const UserController_1 = __importDefault(require("../controller/UserController"));
const router = express_1.default.Router();
router.post('/', UserController_1.default.createUser);
router.get('/', UserController_1.default.getUsers);
router.get('/:id', UserController_1.default.getOneUser);
router.delete('/:id', UserController_1.default.deleteUser);
exports.default = router;
