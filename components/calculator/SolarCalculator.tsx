'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';

export default function SolarCalculator() {
    const t = useTranslations('calculator');
    const tInputs = useTranslations('calculator.inputs');
    const tResults = useTranslations('calculator.results');
    const tLabels = useTranslations('calculator.labels');

    const [monthlyBill, setMonthlyBill] = useState<number>(500);
    const [roofArea, setRoofArea] = useState<number>(100);
    const [sunHours, setSunHours] = useState<number>(6);
    const [results, setResults] = useState<{
        systemSize: number;
        panelsNeeded: number;
        estimatedCost: number;
        monthlySavings: number;
        paybackPeriod: number;
        co2Savings: number;
    } | null>(null);

    const calculate = () => {
        // Average electricity rate in Saudi Arabia (SAR per kWh)
        const electricityRate = 0.18; // SAR per kWh

        // Calculate monthly energy consumption
        const monthlyKWh = monthlyBill / electricityRate;

        // Calculate daily energy requirement
        const dailyKWh = monthlyKWh / 30;

        // System size needed (kW) = Daily kWh / (Sun hours * System efficiency)
        const systemEfficiency = 0.75; // 75% system efficiency
        const systemSize = dailyKWh / (sunHours * systemEfficiency);

        // Panel size (using 400W panels as standard)
        const panelWattage = 400;
        const panelsNeeded = Math.ceil((systemSize * 1000) / panelWattage);

        // Cost estimation (SAR per kW)
        const costPerKW = 5000; // SAR per kW
        const estimatedCost = systemSize * costPerKW;

        // Monthly savings = Monthly bill * 80% (not 100% due to grid backup)
        const monthlySavings = monthlyBill * 0.8;

        // Payback period in years
        const annualSavings = monthlySavings * 12;
        const paybackPeriod = estimatedCost / annualSavings;

        // CO2 savings (kg CO2 per year)
        // Average CO2 emission per kWh in Saudi Arabia is ~0.6 kg
        const co2PerKWh = 0.6;
        const annualKWh = monthlyKWh * 12;
        const co2Savings = annualKWh * co2PerKWh * 0.8; // 80% from solar

        setResults({
            systemSize: Math.round(systemSize * 10) / 10,
            panelsNeeded,
            estimatedCost: Math.round(estimatedCost),
            monthlySavings: Math.round(monthlySavings),
            paybackPeriod: Math.round(paybackPeriod * 10) / 10,
            co2Savings: Math.round(co2Savings),
        });
    };

    return (
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('title')}</h2>
                <p className="text-gray-600">{t('subtitle')}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Input Section */}
                <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-900">Enter Your Details</h3>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {tInputs('monthlyBill')} *
                        </label>
                        <div className="relative">
                            <input
                                type="number"
                                min="0"
                                value={monthlyBill}
                                onChange={(e) => setMonthlyBill(Number(e.target.value))}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                            />
                            <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                                SAR
                            </span>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {tInputs('roofArea')} *
                        </label>
                        <div className="relative">
                            <input
                                type="number"
                                min="0"
                                value={roofArea}
                                onChange={(e) => setRoofArea(Number(e.target.value))}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                            />
                            <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                                m²
                            </span>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {tInputs('sunHours')} *
                        </label>
                        <div className="relative">
                            <input
                                type="number"
                                min="0"
                                max="12"
                                step="0.5"
                                value={sunHours}
                                onChange={(e) => setSunHours(Number(e.target.value))}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                            />
                            <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                                hours
                            </span>
                        </div>
                        <p className="mt-1 text-xs text-gray-500">
                            Average: 5-7 hours in Saudi Arabia
                        </p>
                    </div>

                    <button
                        onClick={calculate}
                        className="w-full py-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-semibold transition-colors"
                    >
                        {tLabels('calculate')}
                    </button>
                </div>

                {/* Results Section */}
                <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-900">Your Solar System</h3>

                    {results ? (
                        <div className="space-y-4">
                            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg p-6 border border-primary/20">
                                <div className="text-center mb-4">
                                    <p className="text-sm text-gray-600 mb-1">{tResults('systemSize')}</p>
                                    <p className="text-4xl font-bold text-primary">
                                        {results.systemSize} kW
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                                    <p className="text-xs text-gray-600 mb-1">{tResults('panelsNeeded')}</p>
                                    <p className="text-2xl font-bold text-gray-900">{results.panelsNeeded}</p>
                                    <p className="text-xs text-gray-500 mt-1">panels (400W each)</p>
                                </div>

                                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                                    <p className="text-xs text-gray-600 mb-1">{tResults('estimatedCost')}</p>
                                    <p className="text-2xl font-bold text-gray-900">
                                        {results.estimatedCost.toLocaleString()}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1">SAR</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                                    <p className="text-xs text-gray-600 mb-1">{tResults('monthlySavings')}</p>
                                    <p className="text-2xl font-bold text-green-600">
                                        {results.monthlySavings.toLocaleString()}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1">SAR/month</p>
                                </div>

                                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                                    <p className="text-xs text-gray-600 mb-1">{tResults('paybackPeriod')}</p>
                                    <p className="text-2xl font-bold text-gray-900">{results.paybackPeriod}</p>
                                    <p className="text-xs text-gray-500 mt-1">{tResults('years')}</p>
                                </div>
                            </div>

                            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-gray-700 mb-1">
                                            {tResults('co2Savings')}
                                        </p>
                                        <p className="text-2xl font-bold text-green-700">
                                            {results.co2Savings.toLocaleString()}
                                        </p>
                                        <p className="text-xs text-gray-600 mt-1">{tResults('kg')} CO₂/year</p>
                                    </div>
                                    <svg
                                        className="w-12 h-12 text-green-500"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                        />
                                    </svg>
                                </div>
                            </div>

                            <button className="w-full py-3 bg-accent hover:bg-accent/90 text-white rounded-lg font-semibold transition-colors">
                                {tLabels('downloadQuote')}
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-full min-h-[400px] border-2 border-dashed border-gray-300 rounded-lg">
                            <div className="text-center">
                                <svg
                                    className="w-16 h-16 text-gray-400 mx-auto mb-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                                    />
                                </svg>
                                <p className="text-gray-500">Fill in the details and click calculate</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}