'use client'

import { useRef } from 'react'
import { Check, Loader2, Play, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'

type CsvUploadButtonProps = {
  label: string
  file: File | null
  rowCount: number
  disabled: boolean
  onFile: (file: File) => void
}

function compactFileName(fileName: string) {
  if (fileName.length <= 20) return fileName
  return `${fileName.slice(0, 13)}...${fileName.slice(-3)}`
}

type TopBarProps = {
  runningMode: 'sample' | 'upload' | null
  bankFile: File | null
  bankRowsCount: number
  invoicesFile: File | null
  invoiceRowsCount: number
  onRunSample: () => void
  onBankFile: (file: File) => void
  onInvoicesFile: (file: File) => void
}

function CsvUploadButton({ label, file, rowCount, disabled, onFile }: CsvUploadButtonProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,text/csv"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          const selectedFile = event.target.files?.[0]
          event.target.value = ''
          if (selectedFile) onFile(selectedFile)
        }}
      />
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="max-w-56"
        disabled={disabled}
        aria-label={file ? `${label}: ${file.name}, ${rowCount} rows uploaded` : label}
        title={file ? `${file.name} · ${rowCount} rows` : label}
        onClick={() => fileInputRef.current?.click()}
      >
        {file ? (
          <>
            <Check data-icon="inline-start" className="text-success" aria-hidden="true" />
            <span>{compactFileName(file.name)}</span>
          </>
        ) : (
          <>
            <Upload data-icon="inline-start" aria-hidden="true" />
            <span className="truncate">{label}</span>
          </>
        )}
      </Button>
    </>
  )
}

export function TopBar({
  runningMode,
  bankFile,
  bankRowsCount,
  invoicesFile,
  invoiceRowsCount,
  onRunSample,
  onBankFile,
  onInvoicesFile,
}: TopBarProps) {
  const isRunning = runningMode !== null

  return (
    <header className="border-b bg-card">
      <div className="mx-auto flex min-h-14 max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 md:px-6">
        <div className="flex items-center gap-2.5 lg:hidden">
          <LedgerMark />
          <span className="text-[15px] font-semibold tracking-tight">ClearLedger</span>
          <span className="hidden border-l pl-2.5 text-xs text-muted-foreground sm:inline">
            Accounts Receivable
          </span>
        </div>

        <div className="ml-auto flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto">
          <CsvUploadButton
            label="Upload Bank Statement"
            file={bankFile}
            rowCount={bankRowsCount}
            disabled={isRunning}
            onFile={onBankFile}
          />
          <CsvUploadButton
            label="Upload Open Invoices"
            file={invoicesFile}
            rowCount={invoiceRowsCount}
            disabled={isRunning}
            onFile={onInvoicesFile}
          />
          <Button size="sm" onClick={onRunSample} disabled={isRunning}>
            {runningMode === 'sample' ? (
              <Loader2 data-icon="inline-start" className="animate-spin" aria-hidden="true" />
            ) : (
              <Play data-icon="inline-start" aria-hidden="true" />
            )}
            {runningMode === 'sample' ? (
              'Reconciling…'
            ) : (
              <>
                <span className="sm:hidden">Run Sample</span>
                <span className="hidden sm:inline">Run Sample Reconciliation</span>
              </>
            )}
          </Button>
        </div>
      </div>
    </header>
  )
}

function LedgerMark() {
  return (
    <span
      aria-hidden="true"
      className="grid size-6 grid-cols-2 gap-0.5 rounded-md bg-primary p-1"
    >
      <span className="rounded-[1px] bg-primary-foreground" />
      <span className="rounded-[1px] bg-primary-foreground/40" />
      <span className="rounded-[1px] bg-primary-foreground/40" />
      <span className="rounded-[1px] bg-primary-foreground" />
    </span>
  )
}
