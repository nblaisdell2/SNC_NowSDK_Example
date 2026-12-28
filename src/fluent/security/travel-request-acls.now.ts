import '@servicenow/sdk/global'
import { Acl } from '@servicenow/sdk/core'
import { travelAdmin } from './roles.now'

Acl({
    $id: Now.ID['travel-request-read'],
    type: 'record',
    table: 'x_2356682_tour_tra_request',
    operation: 'read',
    decisionType: 'allow',
    securityAttribute: 'user_is_authenticated',
    adminOverrides: true,
    description: 'Any logged-in user can read travel requests',
})

Acl({
    $id: Now.ID['travel-request-create'],
    type: 'record',
    table: 'x_2356682_tour_tra_request',
    operation: 'create',
    decisionType: 'allow',
    securityAttribute: 'user_is_authenticated',
    adminOverrides: true,
    description: 'Any logged-in user can submit a travel request',
})

Acl({
    $id: Now.ID['travel-request-write-own'],
    type: 'record',
    table: 'x_2356682_tour_tra_request',
    operation: 'write',
    decisionType: 'allow',
    securityAttribute: 'user_is_authenticated',
    script: `answer = current.getValue('sys_created_by') == gs.getUserName();`,
    adminOverrides: true,
    description: 'Submitters can edit their own travel requests',
})

Acl({
    $id: Now.ID['travel-request-write-admin'],
    type: 'record',
    table: 'x_2356682_tour_tra_request',
    operation: 'write',
    decisionType: 'allow',
    roles: [travelAdmin],
    adminOverrides: true,
    description: 'Travel admins can edit any travel request',
})

Acl({
    $id: Now.ID['travel-request-delete-admin'],
    type: 'record',
    table: 'x_2356682_tour_tra_request',
    operation: 'delete',
    decisionType: 'allow',
    roles: [travelAdmin],
    adminOverrides: true,
    description: 'Only admins can delete travel requests',
})
