export interface IWarehouse {
    ignore_sync: number;
    is_lock_record: number;
    roworder: number;
    code: string;
    name_1: string;
    name_2: string | null;
    address: string | null;
    telephone: string | null;
    fax: string | null;
    user_group: string | null;
    wh_manager: string | null;
    status: number;
    guid_code: string | null;
    branch_code: string | null;
    branch_use: string;
    create_date_time_now: string; // ISO date string
    pp_code: string;
    od_code: string;
    zone_stock: string | null;
}

export interface IProduct {
    ignore_sync: number;
    is_lock_record: number;
    roworder: number;
    code: string;
    code_old: string;
    name_1: string;
    name_2: string | null;
    name_eng_1: string;
    name_eng_2: string | null;
    name_market: string;
    name_for_bill: string;
    short_name: string;
    name_for_pos: string;
    name_for_search: string;
    item_type: number;
    item_category: string;
    group_main: string;
    item_brand: string;
    item_pattern: string;
    item_design: string;
    item_grade: string | null;
    item_class: string | null;
    item_size: string;
    item_color: string;
    item_character: string;
    item_status: number;
    unit_type: number;
    cost_type: number;
    tax_type: number;
    item_sale_type: number;
    item_rent_type: number;
    unit_standard: string;
    unit_cost: string;
    income_type: string | null;
    description: string;
    item_model: string | null;
    ic_serial_no: number;
    remark: string | null;
    status: number;
    guid_code: string | null;
    last_movement_date: string | null;
    average_cost: string;
    item_in_stock: string;
    balance_qty: string;
    accrued_in_qty: string;
    accrued_out_qty: string;
    unit_standard_name: string;
    update_price: number;
    update_detail: number;
    account_code_1: string;
    account_code_2: string;
    account_code_3: string;
    account_code_4: string;
    book_out_qty: string;
    doc_format_code: string;
    unit_standard_stand_value: string;
    unit_standard_divide_value: string;
    sign_code: string | null;
    supplier_code: string | null;
    fixed_cost: string;
    drink_type: number;
    average_cost_1: string;
    group_sub: string;
    use_expire: number;
    barcode_checker_print: number;
    print_order_per_unit: number;
    production_period: number;
    is_new_item: number;
    commission_rate: string | null;
    is_eordershow: number;
    no_discount: number;
    serial_no_format: string | null;
    pos_no_sum: number;
    item_promote: number;
    sum_sale_1: string;
    is_speech: number;
    medicine_register_number: string;
    medicine_standard_code: string;
    quantity: string;
    degree: string;
    is_product_boonrawd: number;
    tpu_code: string;
    gpu_code: string;
    group_sub2: string;
    ic_discount_group: string;
    name_from_remark: number;
    manufacturer_code: string | null;
    create_datetime: string | null;
    last_update_date_time: string;
    create_code: string;
    last_update_code: string;
    have_take_away: number;
    create_date_time_now: string;
    topping_product: number;
    product_age: number;
    qty_per_pallet: number;
    qc_product: number;
    qc_product_retest_day: number;
    require_purchase_from_approve_vendor: number;
    normal_vendor_max_purchase_qty: string;
    pp_code: string;
    od_code: string;
    old_odg_code: string;
    ic_branch_code: string;
    e_catalog: string | null;
    description_tag: string;
    code_last: string | null;
    period_stock: number;
}

export interface IMerchant {
    ignore_sync: number;
    is_lock_record: number;
    roworder: number;
    code: string;
    name_1: string;
    name_2: string | null;
    whcode: string;
    width: number | null;
    weight: string;
    height: number | null;
    depth: number | null;
    status: number;
    guid_code: string | null;
    stock_control: number;
    remark: string;
    create_date_time_now: string;
    pp_code: string | null;
    od_code: string | null;
    is_defect: number;
    is_stock: number;
    is_damage: number;
}

export interface IUnit {
    ignore_sync: number;
    is_lock_record: number;
    roworder: number;
    code: string;
    name_1: string;
    name_2: string;
    status: number;
    guid_code: string;
    create_date_time_now: string;
}


export interface IBoqCreateResponse {
    success: true;
    message: string;
    data: {
        header: {
            doc_no: string;
            doc_date: Date;
            trans_flag: number;
            remark: string;
            project_code: string;
            project_code_to: string;
            side_code: string;
            wh_from: string;
            wh_to: string;
            create_datetime: Date;
        };
        detail: {
            doc_no: string;
            trans_flag: number;
            item_code: string;
            shelf_code: string;
            unit_code: string;
            qty: number;
            wh_code: string;
            doc_date: Date;
        };
    };
}

export interface ICreateBoq {
    doc_ref: string;
    project_code: string;
    sale_code: string;
    remark: string;
    wh_from: string;
    location_from: string;
    creator_code: string;
    details: IBoqDetail[];
}
export interface IBoqDetail {
    item_code: string;
    item_name: string;
    unit_code: string;
    qty: number;
    wh_code: string;
    shelf_code: string;
    stand_value?: number;
    divide_value?: number;
    doc_date_calc?: string | Date;
    doc_time_calc?: string;
}