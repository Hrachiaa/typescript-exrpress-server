class ApiError extends Error {
    constructor(public status: 400 | 404 | 403 | 500, message: string) {
        super(message);
        this.status = status;
    }
    static badRequest(msg: string) {
        return new ApiError(400, msg);
    }
    static notFound(msg: string) {
        return new ApiError(404, msg);
    }
    static forbidden(msg: string) {
        return new ApiError(403, msg);
    }
}
export default ApiError;
