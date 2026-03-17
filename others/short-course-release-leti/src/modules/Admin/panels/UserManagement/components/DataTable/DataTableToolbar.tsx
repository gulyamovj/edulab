import {
  Button,
  InputField,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  FileUpload,
} from '@src/new_components'
import type { Table } from '@tanstack/react-table'
import { useCallback, useContext, useEffect } from 'react'
import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { debounce } from 'lodash'
import { DataTableFacetedFilter } from '@modules/Admin/components/DataTable/DataTableFacetedFilter'
import { X } from 'lucide-react'
import { FormFields } from '../UserManagement'
import { getRouteApi } from '@tanstack/react-router'
import { any } from 'ramda'
import { useSignal } from '@hooks'
import { toast } from 'sonner'
import { typesApi } from '@src/modules/Types/api'
import { SignalConsumer, SignalConsumerWithSelector } from '@src/components'
import { Add, ImportCurve } from 'iconsax-react'
import { AdminPanelCtx } from '@src/modules/Admin/contexts/AdminPanelCtx'
import { departmentApi } from '@src/modules/Department/api'
import { UserInfoSheet } from '../UserInfoSheet'
import { DialogClose } from '@radix-ui/react-dialog'
import { getQuery } from '@/utils'

type T = {
  [x: string]: unknown
  search?: string
  size?: number
  page?: number
  status?: string
  course?: string
  role?: string
  department?: string
}

type DataTableToolbarProps<TData> = {
  table: Table<TData>
}

type OptionsSignal = {
  role: { loading: boolean; options: { label: string; value: number }[] }
  department: { loading: boolean; options: { label: string; value: number }[] }
  status: { loading: boolean; options: { label: string; value: string }[] }
}

// CHANGED: Updated route path to reflect new AuthorizedLayout hierarchy
const Route = getRouteApi('/authorizedLayout/adminLayout/admin/panel')

export function DataTableToolbar<TData>({ table }: DataTableToolbarProps<TData>) {
  const { t } = useTranslation()
  const ctx = useContext(AdminPanelCtx)
  const { getValues, setValue, reset, control } = useFormContext<FormFields>()
  const fetchList = ctx.fetchUserList!
  const pushQueryParam = ctx.pushQueryParam!
  const optionsSignal = useSignal<OptionsSignal>({
    role: { loading: false, options: [] },
    department: { loading: false, options: [] },
    status: { loading: false, options: [] },
  })
  const sheetSignal = useSignal({
    state: false,
  })

  const roleSearchParam = Route.useSearch({ select: (state: T) => state.role })
  const statusSearchParam = Route.useSearch({ select: (state: T) => state.status })
  const departmentSearchParam = Route.useSearch({ select: (state: T) => state.department })

  const selectedRoleValues = roleSearchParam ? `${roleSearchParam}`?.split(',') : []
  const selectedStatusValues = statusSearchParam ? `${statusSearchParam}`.split(',') : []
  const selectedDepartmentValues = departmentSearchParam ? `${departmentSearchParam}`.split(',') : []

  const debouncedFilter = useCallback(debounce(fetchList, 800), [])
  const isFiltered = !!(selectedDepartmentValues.length || selectedStatusValues.length || selectedStatusValues.length)

  useEffect(() => {
    optionsSignal((draft) => {
      draft.department.loading = true
    })
    departmentApi('all', 'get')
      .then(({ data }) => {
        optionsSignal((draft) => {
          draft.department.loading = false
          draft.department.options = data.map((item) => ({ label: item.title || '', value: item.id || -1 }))
        })
      })
      .catch((error) => {
        optionsSignal((draft) => {
          draft.department.loading = false
        })
        toast.error(error?.data?.message || 'Error', {
          position: 'top-right',
          richColors: true,
        })
      })

    optionsSignal((draft) => {
      draft.role.loading = true
    })
    typesApi('{variable}', 'get', { pathParams: { variable: 'role' } })
      .then(({ data }) => {
        optionsSignal((draft) => {
          draft.role.loading = false
          draft.role.options = data as { label: string; value: number }[]
        })
      })
      .catch((error) => {
        optionsSignal((draft) => {
          draft.role.loading = false
        })
        toast.error(error?.data?.message || 'Error', {
          position: 'top-right',
          richColors: true,
        })
      })
    optionsSignal((draft) => {
      draft.status.loading = true
    })
    typesApi('{variable}', 'get', { pathParams: { variable: 'user_status' } })
      .then(({ data }) => {
        optionsSignal((draft) => {
          draft.status.loading = false
          draft.status.options = data as unknown as { label: string; value: string }[]
        })
      })
      .catch((error) => {
        optionsSignal((draft) => {
          draft.status.loading = false
        })
        toast.error(error?.data?.message || 'Error', {
          position: 'top-right',
          richColors: true,
        })
      })
  }, [])

  function onDepartmentSelected(option?: { label: string; value: string | number }) {
    if (!option) {
      setValue('department', [])
      pushQueryParam({ department: null })
      debouncedFilter({ department: null })
      return
    }
    let values = getValues('department')

    if (Array.isArray(values) && !values.find((item) => `${item.value}` === `${option.value}`)) {
      values.push(option as { label: string; value: number })
    } else if (Array.isArray(values)) {
      values = values.filter((item) => `${item.value}` !== `${option.value}`)
    }
    setValue('department', values)
    const joined = !values.length
      ? null
      : values.length === 1
      ? +values[0].value
      : values.map((item) => item.value).join(',')
    pushQueryParam({ department: joined })
    debouncedFilter({ department: joined })
  }

  function onStatusSelected(option?: { label: string; value: string | number }) {
    if (!option) {
      setValue('status', [])
      pushQueryParam({ status: null })
      debouncedFilter({ status: null })
      return
    }
    let values = getValues('status')
    if (Array.isArray(values) && !values.find((item) => item.value === option.value)) {
      values.push(option as { label: string; value: string })
    } else if (Array.isArray(values)) {
      values = values.filter((item) => `${item.value}` !== `${option.value}`)
    }
    setValue('status', values)
    const joined = !values.length
      ? null
      : values.length === 1
      ? values[0].value
      : values.map((item) => item.value).join(',')
    pushQueryParam({ status: joined })
    debouncedFilter({ status: joined })
  }

  function onRoleSelected(option?: { label: string; value: string | number }) {
    if (!option) {
      setValue('role', [])
      pushQueryParam({ role: null })
      debouncedFilter({ role: null })
      return
    }
    let values = getValues('role')
    if (Array.isArray(values) && !values.find((item) => item.value === option.value)) {
      values.push(option as { label: string; value: string })
    } else if (Array.isArray(values)) {
      values = values.filter((item) => `${item.value}` !== `${option.value}`)
    }
    setValue('role', values)
    const joined = !values.length
      ? null
      : values.length === 1
      ? values[0].value
      : values.map((item) => item.value).join(',')
    pushQueryParam({ role: joined })
    debouncedFilter({ role: joined })
  }

  return (
    <div className='flex items-center justify-between gap-[--space-x2] border-b border-[--border-muted] px-[--space-x4] py-[--space-x3]'>
      <div className='left flex grow items-center justify-start gap-[--space-x2-5]'>
        <div className='w-full max-w-[200px] shrink-0'>
          <Controller
            control={control}
            name='search'
            render={({ field }) => (
              <InputField
                {...field}
                onChange={(e) => {
                  field.onChange(e)
                  const value = (e as string).trim()
                  pushQueryParam({ search: value })
                  debouncedFilter({ ...getQuery(), search: value })
                }}
                placeholder={t('search')}
                size='md'
                bordered
              />
            )}
          />
        </div>
        <div className='flex items-center gap-[--space-x2-5]'>
          <SignalConsumerWithSelector signal={optionsSignal} selector={(selection) => selection.role}>
            {({ value: { options, loading } }) => {
              const selectedRoles = options.filter((option) =>
                any((selectedRole) => +selectedRole === +option.value, selectedRoleValues),
              )

              return table.getColumn('role') ? (
                <DataTableFacetedFilter
                  loading={loading}
                  column={table.getColumn('role')}
                  onSelected={onRoleSelected}
                  title='Role'
                  options={options}
                  selectedOptions={selectedRoles}
                />
              ) : null
            }}
          </SignalConsumerWithSelector>
          <SignalConsumerWithSelector signal={optionsSignal} selector={(selection) => selection.department}>
            {({ value: { options, loading } }) => {
              const selectedDepartments = options.filter((option) =>
                any((selectedDepartment) => +selectedDepartment === +option.value, selectedDepartmentValues),
              )
              return table.getColumn('department') ? (
                <DataTableFacetedFilter
                  loading={loading}
                  column={table.getColumn('department')}
                  onSelected={onDepartmentSelected}
                  title='Department'
                  options={options}
                  selectedOptions={selectedDepartments}
                />
              ) : null
            }}
          </SignalConsumerWithSelector>

          <SignalConsumerWithSelector signal={optionsSignal} selector={(selection) => selection.status}>
            {({ value: { options, loading } }) => {
              const selectedStatuses = options.filter((option) =>
                any((selectedStatus) => selectedStatus === option.value)(selectedStatusValues),
              )
              return table.getColumn('status') ? (
                <DataTableFacetedFilter
                  loading={loading}
                  column={table.getColumn('status')}
                  title='Status'
                  onSelected={onStatusSelected}
                  selectedOptions={selectedStatuses}
                  options={options}
                />
              ) : null
            }}
          </SignalConsumerWithSelector>

          {isFiltered && (
            <Button
              leftContent={<X />}
              variant='ghost-neutral'
              onClick={() => {
                const params = { role: null, status: null, department: null }
                reset({ ...getValues(), role: [], status: [], department: [] })
                pushQueryParam(params)
                debouncedFilter(params)
              }}
            >
              {t('reset')}
            </Button>
          )}
        </div>
      </div>
      <div className='right flex shrink-0 items-center justify-end'>
        <div className='flex items-center gap-[--space-x2]'>
          <Dialog>
            <DialogTrigger asChild>
              <Button className='[&_svg]:!size-[--size-20]' variant='outline-neutral' leftContent={<ImportCurve />}>
                {t('importUsers')}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('importUsers')}</DialogTitle>
                <DialogDescription>{t('importUsersModalDesc')}</DialogDescription>
              </DialogHeader>
              <div className='flex flex-col gap-[--space-x4]'>
                <FileUpload single value={[]} onChange={(e) => console.log(e)} />
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant='ghost-neutral'>{t('cancel')}</Button>
                </DialogClose>
                <Button variant='primary-accent'>{t('saveChanges')}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button
            onClick={() => {
              sheetSignal((draft) => {
                draft.state = true
              })
            }}
            className='[&_svg]:!size-[--size-20]'
            variant='primary-accent'
            leftContent={<Add />}
          >
            {t('addUser')}
          </Button>

          <SignalConsumer signal={sheetSignal}>
            {({ value: { state }, signal }) => (
              <UserInfoSheet open={state} signal={signal} title={t('addUser')} description={t('addUser')} />
            )}
          </SignalConsumer>
        </div>
      </div>
    </div>
  )
}
