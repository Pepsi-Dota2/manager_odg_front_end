import { useState, useEffect } from "react";
import type { IDistricts, IProvince, IVillage } from "../types/town.type";

interface TownApi {
    getProvince: () => Promise<{ data: IProvince[] }>;
    getDistricts: (provinceCode: string) => Promise<{ data: IDistricts[] }>;
    getVillage: (provinceCode: string, districtCode: string) => Promise<{ data: IVillage[] }>;
}

export function ProjectHook(town: TownApi) {
    const [provinces, setProvinces] = useState<IProvince[]>([]);
    const [districts, setDistricts] = useState<IDistricts[]>([]);
    const [villages, setVillages] = useState<IVillage[]>([]);
    const [selectedProvince, setSelectedProvince] = useState<string | null>(null);
    const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
    const [selectedVillage, setSelectedVillage] = useState<string | null>(null);

    useEffect(() => {
        async function fetchProvinces() {
            try {
                const res = await town.getProvince();
                setProvinces(res.data);
            } catch (error) {
                console.error("Failed to fetch provinces:", error);
            }
        }
        fetchProvinces();
    }, [town]);

    useEffect(() => {
        async function fetchDistricts() {
            if (selectedProvince) {
                try {
                    const res = await town.getDistricts(selectedProvince);
                    setDistricts(res.data);
                    setSelectedDistrict(null);
                    setVillages([]);
                    setSelectedVillage(null);
                } catch (error) {
                    console.error("Failed to fetch districts:", error);
                }
            } else {
                setDistricts([]);
                setVillages([]);
                setSelectedDistrict(null);
                setSelectedVillage(null);
            }
        }
        fetchDistricts();
    }, [selectedProvince, town]);

    useEffect(() => {
        async function fetchVillages() {
            if (selectedProvince && selectedDistrict) {
                try {
                    const res = await town.getVillage(selectedProvince, selectedDistrict);
                    setVillages(res.data);
                    setSelectedVillage(null);
                } catch (error) {
                    console.error("Failed to fetch villages:", error);
                }
            } else {
                setVillages([]);
                setSelectedVillage(null);
            }
        }
        fetchVillages();
    }, [selectedProvince, selectedDistrict, town]);

    return {
        provinces,
        districts,
        villages,
        selectedProvince,
        setSelectedProvince,
        selectedDistrict,
        setSelectedDistrict,
        selectedVillage,
        setSelectedVillage,
    };
}
