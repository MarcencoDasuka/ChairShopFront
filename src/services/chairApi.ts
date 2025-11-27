import api from './api'
import type { ChairDTO, PaginationResponse } from '../types/Chair'

export const getAllChairs = (page = 0, limit = 6) =>
    api.get<{ payload: PaginationResponse<ChairDTO> }
    >(`/chair/all?page=${page}&limit=${limit}`)
        .then(r => r.data.payload)

export const getChairById = (id: number) =>
    api.get<{ payload: ChairDTO }>(`/chair/${id}`).then(r => r.data.payload)
