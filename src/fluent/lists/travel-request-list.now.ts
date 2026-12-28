import { List, default_view } from '@servicenow/sdk/core'

List({
    table: 'x_2356682_tour_tra_request',
    view: default_view,
    columns: [
        'title',
        'purpose',
        'destination_city',
        'departure_date',
        'return_date',
        'transportation',
        'estimated_total_cost',
    ],
})
