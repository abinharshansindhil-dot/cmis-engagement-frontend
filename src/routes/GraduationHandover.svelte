<script>
  import { link } from 'svelte-spa-router';
  
  let uin = '';
  let verificationCode = '';
  let step = 1; // 1: Enter UIN, 2: Verify Code, 3: Success
  let error = '';
  let success = '';
  let loading = false;
  let studentData = null;

  async function handleRequestVerification() {
    error = '';
    
    if (!uin || uin.length !== 9) {
      error = 'Please enter a valid 9-digit UIN';
      return;
    }

    loading = true;
    
    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/external/handover/request', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        body: JSON.stringify({ uin })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Verification request failed');
      }

      const data = await response.json();
      studentData = data.studentPreview;
      step = 2;
      success = 'Verification code sent to your TAMU email';
      
    } catch (err) {
      error = err.message || 'Failed to request verification. Please check your UIN.';
    } finally {
      loading = false;
    }
  }

  async function handleVerifyAndLink() {
    error = '';
    
    if (!verificationCode || verificationCode.length !== 6) {
      error = 'Please enter the 6-digit verification code';
      return;
    }

    loading = true;
    
    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/external/handover/verify', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        body: JSON.stringify({ uin, verificationCode })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Verification failed');
      }

      step = 3;
      success = 'Your student history has been successfully linked!';
      
    } catch (err) {
      error = err.message || 'Verification failed. Please check your code.';
    } finally {
      loading = false;
    }
  }

  function resetFlow() {
    step = 1;
    uin = '';
    verificationCode = '';
    error = '';
    success = '';
    studentData = null;
  }
</script>

<div class="container">
  <div class="card">
    <h1 class="text-center">Graduation Handover</h1>
    <p class="text-center mt-1">Link your student account to your external profile</p>

    {#if step === 1}
      <form on:submit|preventDefault={handleRequestVerification} class="mt-2">
        <div class="form-group">
          <label for="uin">Student UIN *</label>
          <input
            id="uin"
            type="text"
            bind:value={uin}
            placeholder="123456789"
            pattern="\d{9}"
            maxlength="9"
            required
          />
          <small style="color: var(--muted-text-color, #666); font-size: 0.875rem; display: block; margin-top: 0.25rem;">
            Enter your 9-digit TAMU UIN
          </small>
        </div>

        {#if error}
          <div class="error-message">{error}</div>
        {/if}

        <button type="submit" class="btn btn-primary" disabled={loading} style="width: 100%; margin-top: 1rem;">
          {loading ? 'Requesting...' : 'Request Verification Code'}
        </button>
      </form>
    {/if}

    {#if step === 2}
      <div class="mt-2">
        {#if success}
          <div class="success-message" style="margin-bottom: 1rem;">{success}</div>
        {/if}

        {#if studentData}
          <div style="background: #f9f9f9; padding: 1rem; border-radius: 4px; margin-bottom: 1rem;">
            <h3 style="margin-bottom: 0.5rem;">Student Profile Preview</h3>
            <p><strong>Name:</strong> {studentData.name}</p>
            <p><strong>Major:</strong> {studentData.major}</p>
            <p><strong>Class Year:</strong> {studentData.classYear}</p>
          </div>
        {/if}

        <form on:submit|preventDefault={handleVerifyAndLink}>
          <div class="form-group">
            <label for="verificationCode">Verification Code *</label>
            <input
              id="verificationCode"
              type="text"
              bind:value={verificationCode}
              placeholder="123456"
              pattern="\d{6}"
              maxlength="6"
              required
            />
            <small style="color: #666; font-size: 0.875rem; display: block; margin-top: 0.25rem;">
              Check your TAMU email for the 6-digit code
            </small>
          </div>

          {#if error}
            <div class="error-message">{error}</div>
          {/if}

          <button type="submit" class="btn btn-primary" disabled={loading} style="width: 100%; margin-top: 1rem;">
            {loading ? 'Verifying...' : 'Verify and Link Account'}
          </button>

          <button type="button" class="btn btn-secondary" on:click={resetFlow} style="width: 100%; margin-top: 0.5rem;">
            Start Over
          </button>
        </form>
      </div>
    {/if}

    {#if step === 3}
      <div class="mt-2 text-center">
        <div style="font-size: 3rem; color: var(--success-color); margin-bottom: 1rem;">✓</div>
        <div class="success-message" style="font-size: 1.125rem; margin-bottom: 2rem;">{success}</div>
        
        <p style="margin-bottom: 1rem;">
          Your student history, including past event attendance and profile data, 
          is now linked to your external account.
        </p>

        <button class="btn btn-primary" on:click={() => window.location.href = '/dashboard'} style="margin-top: 1rem;">
          Go to Dashboard
        </button>
      </div>
    {/if}

    <div class="text-center mt-2">
      <a href="/" use:link class="link">← Back to Login</a>
    </div>
  </div>
</div>
