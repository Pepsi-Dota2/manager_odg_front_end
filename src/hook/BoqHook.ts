import { useEffect, useMemo, useState } from "react";
import type { IMerchant, IProduct, IUnit, IWarehouse } from "../types/boq.type";

interface BoqApi {
    getWareHouseDestination: () => Promise<{ data: IWarehouse[] }>;
    getWareHouse: () => Promise<{ data: IWarehouse[] }>;
    getProduct: (search?: string) => Promise<{ data: IProduct[] }>;
    getMerchantDestination: () => Promise<{ data: IMerchant[] }>;
    getMerchant: (whcode: string) => Promise<{ data: IMerchant[] }>;
    getUnit: (ic_code: string) => Promise<{ data: IUnit[] }>;
}

export function ProjectBOQHook(boq: BoqApi) {
    const [warehousesDestination, setWarehousesDestination] = useState<IWarehouse[]>([]);
    const [merchantsDestination, setMerchantsDestination] = useState<IMerchant[]>([]);
    const [warehouses, setWarehouses] = useState<IWarehouse[]>([]);
    const [merchants, setMerchants] = useState<IMerchant[]>([]);
    const [products, setProducts] = useState<IProduct[]>([]);
    const [productSearchQuery, setProductSearchQuery] = useState("");
    const [units, setUnits] = useState<IUnit[]>([]);

    const [selectedWarehouse, setSelectedWarehouse] = useState<string | null>(null);
    const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
    const [selectedMerchant, setSelectedMerchant] = useState<string | null>(null);
    const [selectedMerchantDestination, setSelectedMerchantDestination] = useState<string | null>(null);
    const [selectedUnit, setSelectedUnit] = useState<string | null>(null);
    const [loadingMerchants, setLoadingMerchants] = useState(false);
    const [loadingUnits, setLoadingUnits] = useState(false);

    useEffect(() => {
        async function fetchInitialData() {
            try {
                const [warehouseDestinationRes, merchantDestinationRes, warehouseRes] = await Promise.all([
                    boq.getWareHouseDestination(),
                    boq.getMerchantDestination(),
                    boq.getWareHouse()
                ]);
                setWarehousesDestination(warehouseDestinationRes.data);
                setMerchantsDestination(merchantDestinationRes.data);
                setWarehouses(warehouseRes.data);
                setMerchants([]);
                setUnits([]);
            } catch (error) {
                console.error("Failed to fetch BOQ data:", error);
            }
        }
        fetchInitialData();
    }, [boq]);

    useEffect(() => {
        if (!selectedWarehouse) {
            setMerchants([]);
            setSelectedMerchant(null);
            return;
        }

        async function fetchMerchants() {
            setLoadingMerchants(true);
            try {
                const res = await boq.getMerchant(selectedWarehouse ?? '');
                setMerchants(res.data);
                setSelectedMerchant(null);
            } catch (error) {
                console.error("Failed to fetch merchants:", error);
                setMerchants([]);
                setSelectedMerchant(null);
            } finally {
                setLoadingMerchants(false);
            }
        }

        fetchMerchants();
    }, [selectedWarehouse, boq]);


    useEffect(() => {
        onSearchProduct(productSearchQuery);
    }, []);

    const onSearchProduct = async (search: string) => {
        try {
            if (!search) {
                const res = await boq.getProduct();
                setProducts(res.data);
                setProductSearchQuery('');
            } else {
                const res = await boq.getProduct(search);
                setProducts(res.data);
                setProductSearchQuery(search);
            }
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        if (!selectedProduct) {
            setUnits([]);
            setSelectedUnit('');
            return;
        }

        const fetchUnits = async () => {
            try {
                const res = await boq.getUnit(selectedProduct);
                if (res.data) {
                    const unitsData = Array.isArray(res.data) ? res.data : [res.data];
                    setUnits(unitsData);
                } else {
                    setUnits([]);
                }
                setSelectedUnit('');
            } catch (error) {
                console.error("Failed to fetch units:", error);
                setUnits([]);
                setSelectedUnit('');
            }
        };

        fetchUnits();
    }, [selectedProduct]);

    const handleWarehouseChange = (warehouseCode: string | null) => {
        setSelectedWarehouse(warehouseCode);
        setSelectedMerchant(null);
    };

    const handleProductChange = (productCode: string | null) => {
        setSelectedProduct(productCode);
        setSelectedUnit(null);
    };
    const handleMerchantDestinationChange = (merchantDestinationCode: string | null) => {
        setSelectedMerchantDestination(merchantDestinationCode);
    };

    return {
        warehouses,
        products,
        merchants,
        units,
        selectedWarehouse,
        setSelectedWarehouse: handleWarehouseChange,
        selectedProduct,
        setSelectedProduct: handleProductChange,
        selectedMerchant,
        setSelectedMerchant,
        selectedUnit,
        setSelectedUnit,
        warehousesDestination,
        merchantsDestination,
        setMerchants,
        loadingMerchants,
        loadingUnits,
        onSearchProduct,
        selectedMerchantDestination,
        setSelectedMerchantDestination: handleMerchantDestinationChange,
    };
}