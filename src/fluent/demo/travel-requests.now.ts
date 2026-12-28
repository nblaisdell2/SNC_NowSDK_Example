import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

Record({
    $id: Now.ID['demo-querystring-berlin'],
    $meta: { installMethod: 'demo' },
    table: 'x_2356682_tour_tra_request',
    data: {
        title: 'Querystring - Berlin festival',
        purpose: 'festival',
        destination_city: 'Berlin',
        departure_date: '2027-06-10',
        return_date: '2027-06-14',
        transportation: 'flight',
        flight_class: 'business',
        international_trip: true,
        passport_expiration_date: '2031-04-30',
        visa_required: true,
        business_justification: 'Querystring is booked to perform at a festival in Berlin.',
        estimated_total_cost: 6800,
    },
})

Record({
    $id: Now.ID['demo-rollbacks-austin'],
    $meta: { installMethod: 'demo' },
    table: 'x_2356682_tour_tra_request',
    data: {
        title: 'The Rollbacks - Austin tour leg',
        purpose: 'tour_leg',
        destination_city: 'Austin',
        departure_date: '2027-03-15',
        return_date: '2027-03-20',
        transportation: 'personal_vehicle',
        mileage_estimate: 420,
        international_trip: false,
        visa_required: false,
        business_justification: 'The Rollbacks are driving to Austin with their own gear for this tour leg.',
        estimated_total_cost: 950,
    },
})

Record({
    $id: Now.ID['demo-major-outage-london'],
    $meta: { installMethod: 'demo' },
    table: 'x_2356682_tour_tra_request',
    data: {
        title: 'Major Outage - London tour leg',
        purpose: 'tour_leg',
        destination_city: 'London',
        departure_date: '2027-09-05',
        return_date: '2027-09-12',
        transportation: 'car_rental',
        rental_car_size: 'full_size',
        international_trip: true,
        passport_expiration_date: '2030-11-15',
        visa_required: true,
        business_justification: 'Major Outage needs a full-size rental to reach the London dates with crew and equipment.',
        estimated_total_cost: 4200,
    },
})
