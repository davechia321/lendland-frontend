import BigNumber from 'bignumber.js';

import type { Token, TransactionCategory, TransactionEvent, VToken } from 'types';
import { findTokenByAddress } from 'utilities';

import type { TransactionResponse } from './types';

const formatTransaction = ({
  data: { amountMantissa, category, event, tokenAddress, timestamp, from, ...rest },
  leTokens,
  tokens,
  defaultToken,
}: {
  data: TransactionResponse;
  leTokens: VToken[];
  tokens: Token[];
  defaultToken: Token;
}) => {
  // check if the tokenAddress is from a VToken
  const leToken = findTokenByAddress({
    address: tokenAddress || '',
    tokens: leTokens,
  });

  // if it is, use the VToken decimals and the image from the underlying token
  const transactionToken: Token | undefined = leToken
    ? { ...leToken.underlyingToken, decimals: leToken.decimals }
    : // else get the token from tokenAddress
      findTokenByAddress({ address: tokenAddress || '', tokens });

  // if neither is found, use XVS
  const token = transactionToken || defaultToken;

  return {
    ...rest,
    amountMantissa: new BigNumber(amountMantissa),
    category: category as TransactionCategory,
    event: event as TransactionEvent,
    token,
    from,
    timestamp: new Date(timestamp * 1000), // Convert timestamp to milliseconds
  };
};

export default formatTransaction;
