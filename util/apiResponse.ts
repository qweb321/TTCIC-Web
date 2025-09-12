import { NextResponse } from "next/server";

type ApiResponse<T> = {
    success: boolean;
    message: string;
    data: T;
}

export function successResponse<T>(data: T, status: number = 200) {
    return NextResponse.json<ApiResponse<T>>(
        { success: true, message: '執行成功', data },
        { status }
    );
}

export function errorResponse<T>(message: string, data: T, status: number = 400) {
    return NextResponse.json<ApiResponse<T>>(
        { success: false, message, data },
        { status }
    );
}