import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '9b80ff20fa3840ef9dbe8f549ffd8b92'
                    }
                    'demo-major-outage-london': {
                        table: 'x_2356682_tour_tra_request'
                        id: 'bcd8f33b23a54e44a344029bb3126510'
                    }
                    'demo-querystring-berlin': {
                        table: 'x_2356682_tour_tra_request'
                        id: 'baa3191cc01f4f98b88c33004252fe4a'
                    }
                    'demo-rollbacks-austin': {
                        table: 'x_2356682_tour_tra_request'
                        id: '8c334ebc0d4c463c84ba54c39ac4f5c6'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '31a6542a03c64a5e807b3cac74f4d04c'
                    }
                    'tour-travel-menu': {
                        table: 'sys_app_application'
                        id: '75638cf2e14d498ba775d08e41063c01'
                    }
                    'travel-request-create': {
                        table: 'sys_security_acl'
                        id: '844fbca54e0d4e4389c8da337e6fb56d'
                    }
                    'travel-request-delete-admin': {
                        table: 'sys_security_acl'
                        id: '43f614e5ba0d411ba4458d1476a8b97b'
                    }
                    'travel-request-read': {
                        table: 'sys_security_acl'
                        id: '9f388fa9d57a46718bba6cbd4cc09004'
                    }
                    'travel-request-write-admin': {
                        table: 'sys_security_acl'
                        id: 'a00b02377f994243b89cdbf45ef43222'
                    }
                    'travel-request-write-own': {
                        table: 'sys_security_acl'
                        id: 'eb1c6ccddd6d49e49c3d23e4181a88f2'
                    }
                    'travel-requests-module': {
                        table: 'sys_app_module'
                        id: '4169f775f8ee49909bf9a6f3ca222595'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '02506e07578348c398dbdd6baf714d58'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'flight_class'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '03eabe8219604dd3a8e5afb7179782aa'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'rental_car_size'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '04ad26b342f349e2811712a33fa793a3'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'purpose'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '06f0a94008574fc895a31fbc85d70326'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'mileage_estimate'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '074eeb68bcb54e3eb8d28def41f52b8f'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'purpose'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '08194fdca6cc437bb183b2d26213a01a'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'rental_car_size'
                            value: 'compact'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '0c021509d3544cd8bde4534e716f1342'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            caption: 'Trip Basics'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0c8cd98b78184422ad17336b7316d447'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'rental_car_size'
                            value: 'suv'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '11b8e13159524f41bb8293654547fc20'
                        key: {
                            ui_policy: {
                                id: 'ac0b6c567e1f48be8cedb054c1d5d365'
                                key: {
                                    table: 'x_2356682_tour_tra_request'
                                    short_description: 'Show Rental car size when Transportation is Car Rental'
                                }
                            }
                            field: 'rental_car_size'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '11fb29607b35404c86645d0bf8d1d8d9'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '121e50dcbe394acfa30897f28320e6c0'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'transportation'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '14a29fc2c27b42a09cc5a5e9fd79f62a'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'flight_class'
                            value: 'business'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '15f49238d3f94d5ab61792bf0c76df20'
                        key: {
                            list_id: {
                                id: 'db047396375e4fbcb2fbe9033fe4730d'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'return_date'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '18f0f54db41943df8b11254e5010f340'
                        key: {
                            sys_ui_form: {
                                id: 'c70ed1af01464fb4adbdc2c9b754c733'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'edd0617b78ef4af7bbef9b9bbf735ca3'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'Justification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1b0227cad1d04cfeb2b98b0b4dee8b99'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'transportation'
                            value: 'personal_vehicle'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '1ca20c53971c40908ff1ac0a9de1ab47'
                        key: {
                            sys_ui_form: {
                                id: 'c70ed1af01464fb4adbdc2c9b754c733'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '93dbe3ad0c0948d3997b2fba059dd06c'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'International Travel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1e7074e922714068a40a4e2930df995f'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'flight_class'
                            value: 'premium_economy'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2261dee5966140e4840e0144e8304572'
                        key: {
                            sys_ui_section: {
                                id: '799671cf4dee410ab8a81b6f41ae9d2d'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'Travel Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'transportation'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '24ccbd211b74449ba4a0523fef2b19c2'
                        key: {
                            ui_policy: {
                                id: '2f2c67819ca84b82961727c0249fd37c'
                                key: {
                                    table: 'x_2356682_tour_tra_request'
                                    short_description: 'Show passport and visa fields for international trips'
                                }
                            }
                            field: 'visa_required'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '283d102777394c6e99d208cb84601a94'
                        key: {
                            sys_ui_section: {
                                id: '0c021509d3544cd8bde4534e716f1342'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'purpose'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '28427694d5e94e48961183a3e5b0a5e7'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'purpose'
                            value: 'recording_session'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '284470bc9b534f98b445133d6c759802'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'estimated_total_cost'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '286b7c7fadfd437fbec9dfaf4a78560f'
                        key: {
                            name: 'x_2356682_tour_tra.admin'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2ab0adba5b0c4f48832677604062f637'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '2f2c67819ca84b82961727c0249fd37c'
                        key: {
                            table: 'x_2356682_tour_tra_request'
                            short_description: 'Show passport and visa fields for international trips'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '31692a386fbe45a4891caa66e87a2637'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'transportation'
                            value: 'car_rental'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '31f61c2040344edf9c4afdb128358308'
                        key: {
                            sys_ui_section: {
                                id: '799671cf4dee410ab8a81b6f41ae9d2d'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'Travel Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rental_car_size'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3589e9e0144a49c994acb80cae11af68'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'business_justification'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '38b29eb63327496fb96fda02a2beeb0d'
                        key: {
                            sys_ui_section: {
                                id: '0c021509d3544cd8bde4534e716f1342'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'title'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '3b51a78d715c4d6f9950c183f10472da'
                        key: {
                            ui_policy: {
                                id: 'b7d16bc1b21f45b091f5b5e6e07ae421'
                                key: {
                                    table: 'x_2356682_tour_tra_request'
                                    short_description: 'Show Flight class when Transportation is Flight'
                                }
                            }
                            field: 'flight_class'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3ef47868e0c645d699f2c6342173b1df'
                        key: {
                            sys_ui_section: {
                                id: 'edd0617b78ef4af7bbef9b9bbf735ca3'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'Justification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'business_justification'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '433b51a527bd4649a8c222a82184a0d1'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'flight_class'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '43ec7af59a4e40da98af65be176829cd'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'transportation'
                            value: 'flight'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '44ef2548794b40dda0ece0cf62180035'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '492e1698cecd4e4a971f90feb036235b'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'purpose'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4ec4fd17cc9d4637a455d01d434b680a'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'international_trip'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4ffd993405d541c98c18cf92fc9693f9'
                        key: {
                            sys_ui_section: {
                                id: '93dbe3ad0c0948d3997b2fba059dd06c'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'International Travel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'international_trip'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '5fa96b323c004e13bd50056bef890158'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'flight_class'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '61341a0b6ec04d14981c355fd02acc08'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'transportation'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '615fe3b5a43548008c5baf50d28d47b9'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'departure_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '643723a59fc445748a450f2987693ac3'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'purpose'
                            value: 'tour_leg'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '67c2922b0c9b4f208e1337dbb1f86e64'
                        key: {
                            sys_security_acl: 'a00b02377f994243b89cdbf45ef43222'
                            sys_user_role: {
                                id: '286b7c7fadfd437fbec9dfaf4a78560f'
                                key: {
                                    name: 'x_2356682_tour_tra.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '67de2df99f134b4ba15498ed9a9f05e9'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'flight_class'
                            value: 'economy'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '682ce7fcd7214afd960ea3a052af9514'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'transportation'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '6c451336f6634977924781c6f8620353'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'purpose'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6fd225e6251644f6a4a5380482553b72'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'passport_expiration_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '707d5d2bd1284ceba89582ee6d459cce'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'return_date'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '74261c9f0aa64ba189ae6244c9d2362b'
                        key: {
                            table: 'x_2356682_tour_tra_request'
                            short_description: 'Show Mileage estimate when Transportation is Personal Vehicle'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '799671cf4dee410ab8a81b6f41ae9d2d'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            caption: 'Travel Details'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '79eb94642d244616b95d36bab754c024'
                        key: {
                            list_id: {
                                id: 'db047396375e4fbcb2fbe9033fe4730d'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'title'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7bb6cca74e284231aa30ec87f17e4774'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'passport_expiration_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7c3c70469edc4e02a52be5d2a8b00052'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'return_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '85dc6d6cb4ef4d059eece07ba8443bb1'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'rental_car_size'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8609be7969654d51b3536741316ae219'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'departure_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8881d897434a45369f203f9b8ea798c8'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'visa_required'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8a8b339c85d14045b59bf5ba321f1623'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'visa_required'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8c1827528dcd41369bbdebb4ce5e271f'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'international_trip'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9150026007f94449bb0c722673e300cc'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'rental_car_size'
                            value: 'mid_size'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '93dbe3ad0c0948d3997b2fba059dd06c'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            caption: 'International Travel'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9420b34f41564aaab84dd26a541bcfcc'
                        key: {
                            sys_security_acl: '43f614e5ba0d411ba4458d1476a8b97b'
                            sys_user_role: {
                                id: '286b7c7fadfd437fbec9dfaf4a78560f'
                                key: {
                                    name: 'x_2356682_tour_tra.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '96d9cda05dea4f77be43bb4d14dcac39'
                        key: {
                            sys_ui_section: {
                                id: '0c021509d3544cd8bde4534e716f1342'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'return_date'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9e56040e36f94f4ea848ec72493d81ed'
                        key: {
                            list_id: {
                                id: 'db047396375e4fbcb2fbe9033fe4730d'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'purpose'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a66ab09bd2894c24b0f8928e7277d934'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'rental_car_size'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a7d2543cfc774661bf8a4d325d054c67'
                        key: {
                            list_id: {
                                id: 'db047396375e4fbcb2fbe9033fe4730d'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'estimated_total_cost'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ab8303c2b353447cbafe6e49b6dbec16'
                        key: {
                            sys_ui_section: {
                                id: '0c021509d3544cd8bde4534e716f1342'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'departure_date'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'ac0b6c567e1f48be8cedb054c1d5d365'
                        key: {
                            table: 'x_2356682_tour_tra_request'
                            short_description: 'Show Rental car size when Transportation is Car Rental'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'b0e3b97227e74bbcaa0c53717692e456'
                        key: {
                            sys_ui_form: {
                                id: 'c70ed1af01464fb4adbdc2c9b754c733'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '799671cf4dee410ab8a81b6f41ae9d2d'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'Travel Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b3917bfc63244e63b8b4a29aaf1596ef'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'title'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'b7d16bc1b21f45b091f5b5e6e07ae421'
                        key: {
                            table: 'x_2356682_tour_tra_request'
                            short_description: 'Show Flight class when Transportation is Flight'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'ba3924b5ade745a79f7d2e4f4cf35a34'
                        key: {
                            ui_policy: {
                                id: '2f2c67819ca84b82961727c0249fd37c'
                                key: {
                                    table: 'x_2356682_tour_tra_request'
                                    short_description: 'Show passport and visa fields for international trips'
                                }
                            }
                            field: 'passport_expiration_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bdb7f1233b1048baa3a77391263e498d'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'business_justification'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c243a467383e42edba379330454ee72f'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'purpose'
                            value: 'festival'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c2e14c649ffa4679a97b992b4b32027c'
                        key: {
                            sys_ui_section: {
                                id: '93dbe3ad0c0948d3997b2fba059dd06c'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'International Travel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'visa_required'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'c70ed1af01464fb4adbdc2c9b754c733'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c75f943e27394190b7f0981e68f66eb6'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'destination_city'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c7ce78a6930342548f8769f56b330239'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'destination_city'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ca9135a8f2c64fb98d98973b4d213a16'
                        key: {
                            sys_ui_section: {
                                id: 'edd0617b78ef4af7bbef9b9bbf735ca3'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'Justification'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'estimated_total_cost'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd319d583570f48f6bbb1fa75c4c7e5f9'
                        key: {
                            list_id: {
                                id: 'db047396375e4fbcb2fbe9033fe4730d'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'transportation'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd83232d06b1b4aefa77e4eda6d2ccac8'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'da6cc92e6f9f410aa144346359726ee1'
                        key: {
                            sys_ui_section: {
                                id: '93dbe3ad0c0948d3997b2fba059dd06c'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'International Travel'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'passport_expiration_date'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'db047396375e4fbcb2fbe9033fe4730d'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dda771024516462fa1241c2b74e17d23'
                        key: {
                            sys_ui_section: {
                                id: '799671cf4dee410ab8a81b6f41ae9d2d'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'Travel Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'flight_class'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'dea6533ea5f94e6896aedab05c46e537'
                        key: {
                            ui_policy: {
                                id: '74261c9f0aa64ba189ae6244c9d2362b'
                                key: {
                                    table: 'x_2356682_tour_tra_request'
                                    short_description: 'Show Mileage estimate when Transportation is Personal Vehicle'
                                }
                            }
                            field: 'mileage_estimate'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'df6394a9858e46278591bfe6074b49c5'
                        key: {
                            list_id: {
                                id: 'db047396375e4fbcb2fbe9033fe4730d'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'departure_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e1212452080e47deba6091b29e015c6a'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'mileage_estimate'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e22b10db2bf44c1fbf7f6a330c4025aa'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e46ddd9b715843b6842b7c09860cfa02'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'purpose'
                            value: 'promo_appearance'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ea38310789da4d8d885073665fb1cbbe'
                        key: {
                            sys_ui_section: {
                                id: '0c021509d3544cd8bde4534e716f1342'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'destination_city'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ebe0bc819f624f058c84969f7b3ba265'
                        key: {
                            list_id: {
                                id: 'db047396375e4fbcb2fbe9033fe4730d'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'destination_city'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ecc4404a6e534e86a5eb90e9cd9a8247'
                        key: {
                            sys_ui_section: {
                                id: '799671cf4dee410ab8a81b6f41ae9d2d'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'Travel Details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'mileage_estimate'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'edd0617b78ef4af7bbef9b9bbf735ca3'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            caption: 'Justification'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f5ad28f697264652bd41ff4290706939'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'estimated_total_cost'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f7ba997fee3b42b3bcda09291af922c1'
                        key: {
                            name: 'x_2356682_tour_tra_request'
                            element: 'rental_car_size'
                            value: 'full_size'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'fc6d4f843f4043308f7028e2468f932a'
                        key: {
                            sys_ui_form: {
                                id: 'c70ed1af01464fb4adbdc2c9b754c733'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '0c021509d3544cd8bde4534e716f1342'
                                key: {
                                    name: 'x_2356682_tour_tra_request'
                                    caption: 'Trip Basics'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                ]
            }
        }
    }
}
