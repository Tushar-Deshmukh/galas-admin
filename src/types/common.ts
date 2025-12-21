export interface APIResponse<T = any> {
    status: 'success' | 'failure'
    message?: string,
    data?: T
}

export default interface Pagination {
    page: number,
    perPage: number,
    totalPages: number,
    totalCount: number
}