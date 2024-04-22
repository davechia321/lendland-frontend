import type { Provider } from '@ethersproject/abstract-provider';
import type { Signer } from 'ethers';

import { getVBep20Contract, getVBnbContract } from 'libs/contracts/generated/getters';
import type { VToken } from 'types';

export interface GetVTokenContractInput {
  leToken: VToken;
  signerOrProvider: Signer | Provider;
}

export const getVTokenContract = ({ leToken, signerOrProvider }: GetVTokenContractInput) => {
  const input = {
    address: leToken.address,
    signerOrProvider,
  };

  if (leToken.symbol === 'vBNB') {
    return getVBnbContract(input);
  }

  return getVBep20Contract(input);
};
