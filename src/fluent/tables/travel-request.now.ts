import '@servicenow/sdk/global'
import {
    Table,
    StringColumn,
    ChoiceColumn,
    DateColumn,
    IntegerColumn,
    BooleanColumn,
    MultiLineTextColumn,
    DecimalColumn,
} from '@servicenow/sdk/core'

// "_travel_request" would exceed the 30-character table name limit.
export const x_2356682_tour_tra_request = Table({
    name: 'x_2356682_tour_tra_request',
    label: 'Travel Request',
    display: 'title',
    allowWebServiceAccess: true,
    schema: {
        // Trip basics
        title: StringColumn({ label: 'Title', maxLength: 100, mandatory: true }),
        purpose: ChoiceColumn({
            label: 'Purpose',
            dropdown: 'dropdown_with_none',
            choices: {
                tour_leg: { label: 'Tour Leg', sequence: 0 },
                festival: { label: 'Festival', sequence: 1 },
                promo_appearance: { label: 'Promo Appearance', sequence: 2 },
                recording_session: { label: 'Recording Session', sequence: 3 },
                other: { label: 'Other', sequence: 4 },
            },
        }),
        destination_city: StringColumn({ label: 'Destination city', maxLength: 100 }),
        departure_date: DateColumn({ label: 'Departure date', mandatory: true }),
        return_date: DateColumn({ label: 'Return date', mandatory: true }),

        // Travel details
        transportation: ChoiceColumn({
            label: 'Transportation',
            dropdown: 'dropdown_with_none',
            choices: {
                flight: { label: 'Flight', sequence: 0 },
                car_rental: { label: 'Car Rental', sequence: 1 },
                personal_vehicle: { label: 'Personal Vehicle', sequence: 2 },
            },
        }),
        flight_class: ChoiceColumn({
            label: 'Flight class',
            dropdown: 'dropdown_with_none',
            choices: {
                economy: { label: 'Economy', sequence: 0 },
                premium_economy: { label: 'Premium Economy', sequence: 1 },
                business: { label: 'Business', sequence: 2 },
            },
        }),
        rental_car_size: ChoiceColumn({
            label: 'Rental car size',
            dropdown: 'dropdown_with_none',
            choices: {
                compact: { label: 'Compact', sequence: 0 },
                mid_size: { label: 'Mid-size', sequence: 1 },
                full_size: { label: 'Full-size', sequence: 2 },
                suv: { label: 'SUV', sequence: 3 },
            },
        }),
        mileage_estimate: IntegerColumn({ label: 'Mileage estimate' }),

        // International travel
        international_trip: BooleanColumn({ label: 'International trip', default: false }),
        passport_expiration_date: DateColumn({ label: 'Passport expiration date' }),
        visa_required: BooleanColumn({ label: 'Visa required', default: false }),

        // Justification
        business_justification: MultiLineTextColumn({
            label: 'Business justification',
            maxLength: 4000,
            mandatory: true,
        }),
        estimated_total_cost: DecimalColumn({ label: 'Estimated total cost' }),
    },
})
