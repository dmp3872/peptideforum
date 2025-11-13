'use client'

import { useState } from "react"
import { Calculator, AlertCircle, Info } from "lucide-react"

export default function CalculatorPage() {
  const [vialSize, setVialSize] = useState('')
  const [bacteriostaticWater, setBacteriostaticWater] = useState('')
  const [desiredDose, setDesiredDose] = useState('')
  const [result, setResult] = useState<number | null>(null)

  const calculateDosage = () => {
    const vial = parseFloat(vialSize)
    const water = parseFloat(bacteriostaticWater)
    const dose = parseFloat(desiredDose)

    if (vial && water && dose) {
      // Calculate IU per ml
      const concentration = vial / water
      // Calculate ml needed for desired dose
      const mlNeeded = dose / concentration
      // Convert to units (typically 0.01ml = 1 unit on insulin syringe)
      const units = mlNeeded * 100
      setResult(units)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <Calculator className="h-8 w-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-900">Peptide Dosage Calculator</h1>
        </div>
        <p className="text-gray-600">
          Calculate the correct dosage for your peptide reconstitution
        </p>
      </div>

      {/* Warning Banner */}
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
        <div className="flex">
          <AlertCircle className="h-5 w-5 text-yellow-400" />
          <div className="ml-3">
            <p className="text-sm text-yellow-700">
              <strong>Disclaimer:</strong> This calculator is for educational purposes only.
              Always consult with a healthcare professional before using any peptides.
              Verify all calculations independently.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calculator Form */}
        <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Calculate Dosage</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Vial Size (mg)
              </label>
              <input
                type="number"
                value={vialSize}
                onChange={(e) => setVialSize(e.target.value)}
                placeholder="e.g., 5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bacteriostatic Water (ml)
              </label>
              <input
                type="number"
                value={bacteriostaticWater}
                onChange={(e) => setBacteriostaticWater(e.target.value)}
                placeholder="e.g., 2"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Desired Dose (mg)
              </label>
              <input
                type="number"
                value={desiredDose}
                onChange={(e) => setDesiredDose(e.target.value)}
                placeholder="e.g., 0.25"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              onClick={calculateDosage}
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
            >
              Calculate
            </button>
          </div>

          {result !== null && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm font-medium text-green-900 mb-1">Result:</p>
              <p className="text-2xl font-bold text-green-700">
                {result.toFixed(2)} units
              </p>
              <p className="text-sm text-green-600 mt-2">
                on a standard insulin syringe (100 unit)
              </p>
            </div>
          )}
        </div>

        {/* Information Panel */}
        <div className="space-y-6">
          <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
            <div className="flex items-start space-x-3 mb-3">
              <Info className="h-5 w-5 text-blue-600 mt-0.5" />
              <h3 className="text-lg font-semibold text-blue-900">How to Use</h3>
            </div>
            <ol className="list-decimal list-inside space-y-2 text-sm text-blue-800">
              <li>Enter the total mg in your peptide vial</li>
              <li>Enter the amount of bacteriostatic water you'll add (ml)</li>
              <li>Enter your desired dose per injection (mg)</li>
              <li>Click Calculate to get the units needed on your syringe</li>
            </ol>
          </div>

          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Example</h3>
            <div className="space-y-2 text-sm text-gray-700">
              <p><strong>Vial:</strong> 5mg peptide</p>
              <p><strong>Water:</strong> 2ml bacteriostatic water</p>
              <p><strong>Desired dose:</strong> 0.25mg</p>
              <div className="border-t border-gray-200 my-3"></div>
              <p><strong>Concentration:</strong> 5mg ÷ 2ml = 2.5mg/ml</p>
              <p><strong>Volume needed:</strong> 0.25mg ÷ 2.5mg/ml = 0.1ml</p>
              <p className="text-blue-600 font-semibold">Result: 10 units on insulin syringe</p>
            </div>
          </div>

          <div className="bg-purple-50 rounded-lg p-6 border border-purple-200">
            <h3 className="text-lg font-semibold text-purple-900 mb-3">Storage Tips</h3>
            <ul className="space-y-2 text-sm text-purple-800">
              <li>• Store reconstituted peptides in the refrigerator (2-8°C)</li>
              <li>• Use within 30 days of reconstitution</li>
              <li>• Keep away from light</li>
              <li>• Do not freeze reconstituted peptides</li>
              <li>• Always use bacteriostatic water for reconstitution</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
