import '@servicenow/sdk/global'
import { UiPolicy } from '@servicenow/sdk/core'

// Each transportation policy controls only its own field and hides it again through
// reverseIfFalse, so one policy reversing can never undo another policy's action.
UiPolicy({
    $id: Now.ID['show-flight-class'],
    table: 'x_2356682_tour_tra_request',
    shortDescription: 'Show Flight class when Transportation is Flight',
    conditions: 'transportation=flight',
    global: true,
    onLoad: true,
    reverseIfFalse: true,
    actions: [{ field: 'flight_class', visible: true }],
})

UiPolicy({
    $id: Now.ID['show-rental-car-size'],
    table: 'x_2356682_tour_tra_request',
    shortDescription: 'Show Rental car size when Transportation is Car Rental',
    conditions: 'transportation=car_rental',
    global: true,
    onLoad: true,
    reverseIfFalse: true,
    actions: [{ field: 'rental_car_size', visible: true }],
})

UiPolicy({
    $id: Now.ID['show-mileage-estimate'],
    table: 'x_2356682_tour_tra_request',
    shortDescription: 'Show Mileage estimate when Transportation is Personal Vehicle',
    conditions: 'transportation=personal_vehicle',
    global: true,
    onLoad: true,
    reverseIfFalse: true,
    actions: [{ field: 'mileage_estimate', visible: true }],
})

UiPolicy({
    $id: Now.ID['show-international-fields'],
    table: 'x_2356682_tour_tra_request',
    shortDescription: 'Show passport and visa fields for international trips',
    conditions: 'international_trip=true',
    global: true,
    onLoad: true,
    reverseIfFalse: true,
    actions: [
        { field: 'passport_expiration_date', visible: true },
        { field: 'visa_required', visible: true },
    ],
})
