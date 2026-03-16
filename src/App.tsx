/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  User, 
  Smartphone, 
  Zap, 
  Droplets, 
  Globe, 
  Landmark, 
  CreditCard, 
  Plane, 
  Hotel, 
  Bus, 
  ArrowLeft, 
  Info, 
  RefreshCw, 
  Contact, 
  FileText, 
  MoreVertical,
  ChevronRight,
  Home as HomeIcon,
  LayoutGrid,
  HelpCircle,
  QrCode,
  History,
  Wallet,
  Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Screen = 'HOME' | 'SEND_MONEY_RECIPIENT' | 'SEND_MONEY_AMOUNT' | 'TRANSACTION_DETAILS';

export default function App() {
  const [screen, setScreen] = useState<Screen>('HOME');
  const [amount, setAmount] = useState('0');
  const [phoneNumber, setPhoneNumber] = useState('');
  const balance = "1,000,000.00";

  const navigateTo = (nextScreen: Screen) => {
    setScreen(nextScreen);
  };

  const renderScreen = () => {
    switch (screen) {
      case 'HOME':
        return <HomeScreen onSendMoney={() => navigateTo('SEND_MONEY_RECIPIENT')} onStatement={() => navigateTo('TRANSACTION_DETAILS')} balance={balance} />;
      case 'SEND_MONEY_RECIPIENT':
        return (
          <SendMoneyRecipient 
            onBack={() => navigateTo('HOME')} 
            onProceed={() => navigateTo('SEND_MONEY_AMOUNT')}
            balance={balance}
            phoneNumber={phoneNumber}
            setPhoneNumber={setPhoneNumber}
          />
        );
      case 'SEND_MONEY_AMOUNT':
        return (
          <SendMoneyAmount 
            onBack={() => navigateTo('SEND_MONEY_RECIPIENT')} 
            onContinue={() => navigateTo('TRANSACTION_DETAILS')}
            balance={balance}
            amount={amount}
            setAmount={setAmount}
          />
        );
      case 'TRANSACTION_DETAILS':
        return <TransactionDetails onBack={() => navigateTo('HOME')} balance={balance} amount={amount} />;
      default:
        return <HomeScreen onSendMoney={() => navigateTo('SEND_MONEY_RECIPIENT')} onStatement={() => navigateTo('TRANSACTION_DETAILS')} balance={balance} />;
    }
  };

  return (
    <div className="min-h-[100dvh] bg-gray-100 font-sans text-gray-800 max-w-md mx-auto overflow-hidden relative shadow-2xl flex flex-col">
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="flex-1 flex flex-col"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// --- Components ---

function BalanceCard({ balance, showEye = true }: { balance: string, showEye?: boolean }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center justify-between mb-4 mx-4">
      <div className="flex items-center gap-3">
        <div className="bg-gray-100 p-2 rounded-lg">
          <CreditCard className="w-6 h-6 text-gray-600" />
        </div>
        <div>
          <div className="flex items-center gap-1">
            <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">NPR</span>
            <span className="text-lg font-bold text-gray-800 tracking-tight">{balance}</span>
          </div>
          <p className="text-xs text-gray-400 font-medium">Balance</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        {showEye ? (
          <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center">
            <div className="relative">
              <div className="w-6 h-4 border-2 border-gray-400 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              </div>
            </div>
          </div>
        ) : (
          <RefreshCw className="w-5 h-5 text-green-600" />
        )}
        {showEye && (
          <div className="flex items-center gap-2 border-l border-gray-200 pl-3">
            <div className="text-right">
              <div className="flex items-center gap-1 justify-end">
                <span className="text-lg font-bold text-gray-800">1102.37</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
              <p className="text-xs text-gray-400 font-medium">Fonepoints</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function HomeScreen({ onSendMoney, onStatement, balance }: { onSendMoney: () => void, onStatement: () => void, balance: string }) {
  return (
    <div className="flex flex-col h-full bg-[#F4F7F6]">
      {/* Header */}
      <div className="bg-[#3BB143] pt-4 pb-12 px-4 rounded-b-[40px] relative shrink-0">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <User className="w-7 h-7 text-gray-400" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                  <div className="w-2 h-1 border-b-2 border-r-2 border-white rotate-45 -mt-0.5"></div>
                </div>
              </div>
            </div>
            <h1 className="text-white text-xl font-semibold">Hi, Kamal</h1>
          </div>
          <div className="flex items-center gap-4">
            <Search className="w-6 h-6 text-white" />
            <Bell className="w-6 h-6 text-white" />
          </div>
        </div>
        
        {/* Floating Balance Card */}
        <div className="absolute -bottom-8 left-0 right-0">
          <BalanceCard balance={balance} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pt-12 pb-24 px-4 space-y-4">
        {/* Main Actions */}
        <div className="bg-white rounded-2xl p-4 shadow-sm grid grid-cols-4 gap-4">
          <ActionItem icon={<Smartphone className="text-green-600" />} label="Load Money" />
          <ActionItem icon={<CreditCard className="text-green-600" />} label="Send Money" onClick={onSendMoney} />
          <ActionItem icon={<Landmark className="text-green-600" />} label="Bank Transfer" />
          <ActionItem icon={<RefreshCw className="text-green-600" />} label="Remittance" />
        </div>

        {/* Utility & Bill Payments */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-base font-bold mb-4 text-gray-700">Utility & Bill Payments</h2>
          <div className="grid grid-cols-4 gap-y-6 gap-x-2">
            <ActionItem icon={<Smartphone className="text-blue-500" />} label="Topup & Data" />
            <ActionItem icon={<Zap className="text-yellow-500" />} label="Electricity" />
            <ActionItem icon={<Droplets className="text-blue-400" />} label="Khanepani" />
            <ActionItem icon={<Globe className="text-green-500" />} label="Internet" />
            <ActionItem icon={<Landmark className="text-indigo-500" />} label="Govt. Payment" />
            <ActionItem icon={<History className="text-red-400" />} label="Traffic Fine Payment" />
            <ActionItem icon={<User className="text-green-400" />} label="Education Fee" />
            <div className="flex flex-col items-center justify-center">
              <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center">
                <ChevronRight className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Travels & Ticketing */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-base font-bold mb-4 text-gray-700">Travels & Ticketing</h2>
          <div className="grid grid-cols-4 gap-y-6 gap-x-2">
            <ActionItem icon={<Plane className="text-blue-500" />} label="Airlines" />
            <ActionItem icon={<Plane className="text-green-500 rotate-45" />} label="Intl Airlines" />
            <ActionItem icon={<Hotel className="text-orange-500" />} label="Hotels" />
            <ActionItem icon={<Bus className="text-blue-600" />} label="Bus Ticket" />
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-gray-100 py-2 px-6 flex items-center justify-between fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50">
        <NavItem icon={<HomeIcon className="w-6 h-6 text-green-600" />} label="Home" active />
        <button onClick={onStatement}>
          <NavItem icon={<History className="w-6 h-6 text-gray-400" />} label="Statement" />
        </button>
        <div className="relative -top-6">
          <div className="w-14 h-14 bg-green-600 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
            <QrCode className="w-7 h-7 text-white" />
          </div>
        </div>
        <NavItem icon={<HelpCircle className="w-6 h-6 text-gray-400" />} label="Support" />
        <div className="w-12 h-12"></div> {/* Placeholder for removed More button */}
      </div>
    </div>
  );
}

function ActionItem({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick?: () => void }) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-2 group">
      <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center group-active:scale-95 transition-transform">
        {React.cloneElement(icon as React.ReactElement, { className: "w-6 h-6" })}
      </div>
      <span className="text-[11px] font-medium text-gray-600 text-center leading-tight">{label}</span>
    </button>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1">
      {icon}
      <span className={`text-[10px] font-bold ${active ? 'text-green-600' : 'text-gray-400'}`}>{label}</span>
    </div>
  );
}

function SendMoneyRecipient({ onBack, onProceed, balance, phoneNumber, setPhoneNumber }: { 
  onBack: () => void, 
  onProceed: () => void, 
  balance: string,
  phoneNumber: string,
  setPhoneNumber: (val: string) => void
}) {
  return (
    <div className="flex flex-col h-screen bg-[#F4F7F6]">
      <div className="bg-[#3BB143] pt-6 pb-12 px-4 rounded-b-[40px] relative">
        <div className="flex items-center justify-between mb-6">
          <button onClick={onBack} className="p-2">
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h1 className="text-white text-xl font-semibold">Send Money</h1>
          <button className="p-2">
            <Info className="w-6 h-6 text-white" />
          </button>
        </div>
        <div className="absolute -bottom-8 left-0 right-0">
          <BalanceCard balance={balance} showEye={false} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pt-12 px-4 space-y-6">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="text-sm font-bold text-gray-700 mb-4">Recent Fund Transfers</h2>
          <div className="flex gap-4 overflow-x-auto pb-2">
            <RecentTransfer name="Ghanshyam Ghi..." amount="70.00" />
            <RecentTransfer name="Ganesh Belbase" amount="50.00" />
            <RecentTransfer name="Pral..." amount="100.00" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex border-b border-gray-100">
            <button className="flex-1 pb-3 text-green-600 font-bold border-b-2 border-green-600 flex items-center justify-center gap-2">
              <Smartphone className="w-5 h-5" />
              Mobile N...
            </button>
            <button className="flex-1 pb-3 text-gray-400 font-bold flex items-center justify-center gap-2">
              <Bell className="w-5 h-5" />
              Email Ad...
            </button>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700">eSewa ID</label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Mobile Number" 
                className="w-full bg-gray-50 border-none rounded-xl p-4 pr-12 text-lg font-medium outline-none focus:ring-2 focus:ring-green-500"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
              <Contact className="absolute right-4 top-1/2 -translate-y-1/2 text-green-600 w-6 h-6" />
            </div>
          </div>

          <button 
            onClick={onProceed}
            className="w-full bg-[#3BB143] text-white font-bold py-4 rounded-xl shadow-lg active:scale-95 transition-transform"
          >
            PROCEED
          </button>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm flex items-start gap-4">
          <div className="bg-green-50 p-2 rounded-full">
            <Zap className="w-5 h-5 text-green-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-bold text-gray-700">Secure Your Fund Transfer</h3>
            <p className="text-xs text-gray-500 leading-relaxed mt-1">
              Sending Money to an unknown user? Use eScrow Service to securely transfer fund to another eSewa user.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RecentTransfer({ name, amount }: { name: string, amount: string }) {
  return (
    <div className="bg-gray-50 rounded-xl p-3 min-w-[140px] border border-gray-100">
      <p className="text-xs font-bold text-gray-800 truncate">{name}</p>
      <p className="text-[10px] text-gray-500 mt-1">NPR {amount}</p>
    </div>
  );
}

function SendMoneyAmount({ onBack, onContinue, balance, amount, setAmount }: { 
  onBack: () => void, 
  onContinue: () => void, 
  balance: string,
  amount: string,
  setAmount: React.Dispatch<React.SetStateAction<string>>
}) {
  const [isLoading, setIsLoading] = useState(false);

  const handleKeyPress = (key: string) => {
    if (isLoading) return;
    if (key === 'back') {
      setAmount(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
    } else if (key === '.') {
      if (!amount.includes('.')) setAmount(prev => prev + '.');
    } else {
      setAmount(prev => (prev === '0' ? key : prev + key));
    }
  };

  const handleContinue = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onContinue();
    }, 3000);
  };

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden">
      <div className="bg-[#3BB143] pt-4 pb-10 px-4 rounded-b-[40px] relative shrink-0">
        <div className="flex items-center gap-6 mb-4">
          <button onClick={onBack} className="p-2">
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h1 className="text-white text-xl font-semibold">Send Money</h1>
        </div>
        <div className="absolute -bottom-8 left-0 right-0">
          <BalanceCard balance={balance} showEye={false} />
        </div>
      </div>

      <div className="flex-1 pt-10 px-4 flex flex-col justify-between overflow-y-auto">
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-gray-800">Ga***** Belbase</h2>
                <p className="text-[10px] text-gray-500">eSewa ID - +9779764684189</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-gray-500">Escrow</span>
                <div className="w-8 h-4 bg-gray-200 rounded-full relative">
                  <div className="absolute right-1 top-0.5 w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-4">
            <div className="flex items-center gap-2 border-b-2 border-green-600 pb-1 w-full max-w-[200px] justify-center">
              <span className="text-2xl font-bold text-green-600">रु.</span>
              <span className="text-3xl font-bold text-gray-800">{amount}</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">Send Amount</p>
          </div>
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-y-1 gap-x-6 py-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, '.', 0, 'back'].map((key) => (
            <button 
              key={key}
              onClick={() => handleKeyPress(key.toString())}
              className="h-12 flex items-center justify-center text-xl font-semibold text-gray-700 active:bg-gray-100 rounded-full transition-colors disabled:opacity-50"
              disabled={isLoading}
            >
              {key === 'back' ? <History className="w-5 h-5 rotate-180" /> : key}
            </button>
          ))}
        </div>

        <div className="pb-6">
          <button 
            onClick={handleContinue}
            disabled={isLoading}
            className="w-full bg-[#3BB143] text-white font-bold py-3.5 rounded-xl shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-3 disabled:bg-green-400"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>PROCESSING...</span>
              </>
            ) : (
              'CONTINUE'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function TransactionDetails({ onBack, balance, amount }: { onBack: () => void, balance: string, amount: string }) {
  return (
    <div className="flex flex-col h-screen bg-[#F0F4F8]">
      <div className="bg-[#3BB143] pt-6 pb-20 px-4 rounded-b-[40px] relative">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2">
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
            <h1 className="text-white text-xl font-semibold">Transaction Details</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-2 rounded-lg">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <MoreVertical className="w-6 h-6 text-white" />
          </div>
        </div>
        <div className="absolute -bottom-10 left-0 right-0 px-4">
          <div className="bg-white rounded-3xl p-6 shadow-md flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center">
                <Wallet className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <p className="text-gray-500 text-sm">NPR <span className="font-bold text-gray-800 text-lg">XXXX.XX</span></p>
                <p className="text-gray-400 text-xs">Balance</p>
              </div>
            </div>
            <RefreshCw className="w-6 h-6 text-gray-400" />
          </div>
        </div>
      </div>

      <div className="flex-1 px-4 pt-16 overflow-y-auto pb-24">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-start justify-between mb-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center border border-green-100">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl">e</div>
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-800">Fonepay Payment</h2>
                <p className="text-xs text-gray-400 mt-1">2026-03-11 05:59 PM</p>
                <div className="mt-2 inline-block bg-green-50 text-green-600 text-[10px] font-bold px-3 py-1 rounded-full border border-green-100">
                  Complete
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 text-red-600 font-bold text-lg">
              <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-red-600"></div>
              {parseFloat(amount).toFixed(2)}
            </div>
          </div>

          <div className="border-t border-dashed border-gray-200 my-6"></div>

          <div className="grid grid-cols-2 gap-y-8">
            <DetailItem label="Amount (NPR):" value={amount} />
            <DetailItem label="Transaction Code:" value="1D9SSRC" />
            <DetailItem label="Processed By:" value="9847072988" />
            <div className="col-span-1"></div>
            
            <DetailItem label="Merchant Code:" value="2222270002587290" />
            <DetailItem label="Transaction Currency:" value="NPR" />
            
            <DetailItem label="Initiator:" value="9847072988" />
            <DetailItem label="Description:" value="kamal" />
            
            <DetailItem label="Total Calculated Amount:" value={parseFloat(amount).toFixed(1)} />
            <DetailItem label="Merchant Name:" value="B AND B FRESH HOUSE" />
            
            <div className="col-span-2">
              <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wider mb-1">Unique Request Id: Payment Method:</p>
              <p className="text-sm font-bold text-gray-800">1D9SSRC</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Tooltip */}
      <div className="fixed bottom-4 left-4 right-4 bg-white rounded-2xl p-4 shadow-lg border border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
            <Compass className="w-6 h-6 text-gray-600" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-800">Others</p>
            <p className="text-xs text-gray-400">This will help organize your expenses.</p>
          </div>
        </div>
        <button className="text-green-600 text-sm font-bold flex items-center gap-1">
          Change <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function DetailItem({ label, value }: { label: string, value: string }) {
  return (
    <div>
      <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wider mb-1">{label}</p>
      <p className="text-sm font-bold text-gray-800">{value}</p>
    </div>
  );
}
