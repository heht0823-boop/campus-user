import type { Feedback, PaginatedResponse } from "../model";

export type GetFeedbackListRes = PaginatedResponse<Feedback>;
export type GetFeedbackDetailRes = Feedback;
