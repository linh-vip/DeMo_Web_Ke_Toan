import { useCallback, useMemo, useRef, useState } from 'react';

const INITIAL_VALUES = {
  fullName: '',
  phone: '',
  companyTaxId: '',
  selectedService: '',
};

const FIELD_ORDER = ['fullName', 'phone', 'companyTaxId', 'selectedService'];
const VN_PHONE_REGEX = /^(0|\+84)[35789][0-9]{8}$/;

function validateFormValues(values) {
  const nextErrors = {};

  if (values.fullName.trim().length < 2) {
    nextErrors.fullName =
      'Vui lòng nhập họ và tên đầy đủ (tối thiểu 2 ký tự).';
  }

  const normalizedPhone = values.phone.replace(/[\s.-]/g, '');
  if (!VN_PHONE_REGEX.test(normalizedPhone)) {
    nextErrors.phone =
      'Vui lòng nhập số điện thoại Việt Nam hợp lệ (10 số, bắt đầu bằng 0 hoặc +84).';
  }

  if (values.companyTaxId.trim().length < 3) {
    nextErrors.companyTaxId = 'Vui lòng nhập tên công ty hoặc mã số thuế.';
  }

  if (!values.selectedService) {
    nextErrors.selectedService =
      'Vui lòng chọn dịch vụ hoặc gói chi phí quan tâm.';
  }

  return nextErrors;
}

export function useConsultationForm({ onSuccess } = {}) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});

  const fullNameRef = useRef(null);
  const phoneRef = useRef(null);
  const companyTaxIdRef = useRef(null);
  const selectedServiceRef = useRef(null);

  const refs = useMemo(
    () => ({
      fullName: fullNameRef,
      phone: phoneRef,
      companyTaxId: companyTaxIdRef,
      selectedService: selectedServiceRef,
    }),
    []
  );

  const handleChange = useCallback((fieldName, nextValue) => {
    setValues((prev) => ({
      ...prev,
      [fieldName]: nextValue,
    }));

    setErrors((prev) => {
      if (!prev[fieldName]) return prev;
      const updated = { ...prev };
      delete updated[fieldName];
      return updated;
    });
  }, []);

  const prefillService = useCallback((serviceOptionValue) => {
    if (!serviceOptionValue) return;

    setValues((prev) => ({
      ...prev,
      selectedService: serviceOptionValue,
    }));

    setErrors((prev) => {
      if (!prev.selectedService) return prev;
      const updated = { ...prev };
      delete updated.selectedService;
      return updated;
    });
  }, []);

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();

      const nextErrors = validateFormValues(values);
      const firstErrorField = FIELD_ORDER.find((field) => nextErrors[field]);

      if (firstErrorField) {
        setErrors(nextErrors);
        refs[firstErrorField]?.current?.focus();
        return false;
      }

      const customerName = values.fullName.trim();
      const chosenService = values.selectedService;

      // TODO: gửi dữ liệu tới API

      setValues(INITIAL_VALUES);
      setErrors({});

      onSuccess?.({
        title: 'Đăng ký tư vấn thành công!',
        message: `Cảm ơn ${customerName}. Chuyên viên MK sẽ liên hệ tư vấn "${chosenService}" trong vòng 30 phút.`,
      });

      return true;
    },
    [values, onSuccess, refs]
  );

  return {
    values,
    errors,
    refs,
    handleChange,
    prefillService,
    handleSubmit,
  };
}
